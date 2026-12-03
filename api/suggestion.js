
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { name, message, type } = req.body || {};

    if (!name || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const text = `📩 New Fortnite Plaza Suggestion

Name: ${String(name).slice(0, 100)}
Type: ${String(type || "General").slice(0, 100)}
Message: ${String(message).slice(0, 3000)}`;

    const results = await Promise.all([
      fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text
        })
      }),
      fetch(`https://tapi.bale.ai/bot${process.env.BALE_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.BALE_CHAT_ID,
          text
        })
      })
    ]);

    const statuses = await Promise.all(
      results.map(async r => r.ok && (await r.json()).ok)
    );

    if (!statuses.every(Boolean)) {
      return res.status(502).json({ error: "One or more deliveries failed" });
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Server error" });
  }
}
