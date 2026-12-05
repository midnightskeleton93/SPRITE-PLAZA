const crypto = require("crypto");

const COOKIE = "fortnite_plaza_session";
const STATE_COOKIE = "epic_oauth_state";

function parseCookies(req) {
  const result = {};
  (req.headers.cookie || "").split(";").forEach(part => {
    const i = part.indexOf("=");
    if (i > -1) result[part.slice(0, i).trim()] =
      decodeURIComponent(part.slice(i + 1).trim());
  });
  return result;
}

function sign(value) {
  return crypto.createHmac("sha256", process.env.EPIC_CLIENT_SECRET)
    .update(value).digest("base64url");
}

function makeSession(user) {
  const payload = Buffer.from(JSON.stringify({
    name: user.displayName || "Epic Player",
    accountId: user.account_id,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  })).toString("base64url");

  return payload + "." + sign(payload);
}

function readSession(token) {
  if (!token || !process.env.EPIC_CLIENT_SECRET) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const expected = Buffer.from(sign(parts[0]));
  const actual = Buffer.from(parts[1]);

  if (expected.length !== actual.length ||
      !crypto.timingSafeEqual(expected, actual)) return null;

  try {
    const data = JSON.parse(Buffer.from(parts[0], "base64url").toString());
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

module.exports = async function handler(req, res) {
  const action = req.query.action;
  const cookies = parseCookies(req);

  const clearCookies = [
    `${COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`,
    `${STATE_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`
  ];

  try {
    if (!process.env.EPIC_CLIENT_ID ||
        !process.env.EPIC_CLIENT_SECRET ||
        !process.env.EPIC_REDIRECT_URI) {
      return res.status(500).json({ error: "Epic OAuth is not configured." });
    }

    // Start Epic login
    if (action === "login" && req.method === "GET") {
      const state = crypto.randomBytes(32).toString("hex");

      res.setHeader("Set-Cookie",
        `${STATE_COOKIE}=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=300`);

      const params = new URLSearchParams({
        client_id: process.env.EPIC_CLIENT_ID,
        response_type: "code",
        scope: "basic_profile",
        redirect_uri: process.env.EPIC_REDIRECT_URI,
        state
      });

      return res.redirect(
        302,
        "https://www.epicgames.com/id/authorize?" + params.toString()
      );
    }

    // Complete login after Epic redirects back to the website
    if (action === "callback" && req.method === "POST") {
      const { code, state } = req.body || {};

      if (!code || !state || !cookies[STATE_COOKIE] ||
          state !== cookies[STATE_COOKIE]) {
        res.setHeader("Set-Cookie", clearCookies);
        return res.status(400).json({ error: "Invalid login state." });
      }

      const basic = Buffer.from(
        process.env.EPIC_CLIENT_ID + ":" + process.env.EPIC_CLIENT_SECRET
      ).toString("base64");

      const tokenResponse = await fetch(
        "https://api.epicgames.dev/epic/oauth/v2/token",
        {
          method: "POST",
          headers: {
            Authorization: "Basic " + basic,
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: new URLSearchParams({
            grant_type: "authorization_code",
            code,
            redirect_uri: process.env.EPIC_REDIRECT_URI,
            scope: "basic_profile"
          })
        }
      );

      const tokenData = await tokenResponse.json();

      if (!tokenResponse.ok || !tokenData.access_token) {
        res.setHeader("Set-Cookie", clearCookies);
        return res.status(401).json({ error: "Epic token exchange failed." });
      }

      const profileResponse = await fetch(
        "https://api.epicgames.dev/epic/oauth/v2/userInfo",
        {
          headers: {
            Authorization: "Bearer " + tokenData.access_token
          }
        }
      );

      const profile = await profileResponse.json();

      if (!profileResponse.ok || !profile.displayName) {
        res.setHeader("Set-Cookie", clearCookies);
        return res.status(401).json({ error: "Could not read Epic profile." });
      }

      const session = makeSession(profile);

      res.setHeader("Set-Cookie", [
        `${COOKIE}=${session}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`,
        `${STATE_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`
      ]);

      return res.status(200).json({
        name: profile.displayName,
        verified: true
      });
    }

    // Check existing login
    if (action === "me" && req.method === "GET") {
      const session = readSession(cookies[COOKIE]);

      if (!session) return res.status(401).json({ loggedIn: false });

      return res.status(200).json({
        loggedIn: true,
        name: session.name,
        verified: true
      });
    }

    // Log out
    if (action === "logout" && req.method === "POST") {
      res.setHeader("Set-Cookie", clearCookies);
      return res.status(200).json({ ok: true });
    }

    return res.status(404).json({ error: "Not found." });
  } catch (error) {
    console.error("Epic OAuth error:", error);
    return res.status(500).json({ error: "Epic login failed. Please try again." });
  }
};
