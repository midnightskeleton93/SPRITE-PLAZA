/* Fortnite Plaza V2 — complete client application */
(() => {
"use strict";

const $ = id => document.getElementById(id);
const db = window.supabaseClient || null;
const state = {
  user: null, profile: null, role: "user", trades: [], tradeLimit: 24,
  awards: [], awardProgress: {}, spriteStates: {}, epic: null, page: "home"
};
const roleRank = { user: 0, member: 0, elite: 0, moderator: 1, admin: 2, owner: 3 };
const esc = v => String(v ?? "").replace(/[&<>"']/g, c =>
  ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const when = v => { try { return new Date(v).toLocaleString(); } catch { return ""; } };
const toast = (message, error=false) => {
  const el = document.createElement("div");
  el.className = "toast" + (error ? " error" : "");
  el.textContent = message;
  $("toastRegion").append(el);
  setTimeout(() => el.remove(), 3600);
};
const canModerate = () => (roleRank[state.role] ?? 0) >= 1;

function showPage(name) {
  if (name === "moderation" && !canModerate()) {
    toast("Staff permissions are required.", true);
    return;
  }
  state.page = name;
  document.querySelectorAll(".page").forEach(x =>
    x.classList.toggle("active", x.id === "page-" + name));
  document.querySelectorAll(".nav-link").forEach(x =>
    x.classList.toggle("active", x.dataset.page === name));
  const titles = {
    home:"Overview", trading:"Trading Plaza", infinite:"Infinite Plaza",
    sprites:"Sprite Plaza", inbox:"Messages", profile:"Profile", moderation:"Moderation"
  };
  $("pageTitle").textContent = titles[name] || "Plaza";
  if (name === "trading") loadTrades();
  if (name === "infinite") loadAwards();
  if (name === "sprites") loadSpriteStates();
  if (name === "inbox") loadInbox();
  if (name === "moderation") loadReports();
  $("sidebar").classList.remove("mobile-open");
  window.scrollTo({ top:0, behavior:"smooth" });
}

document.querySelectorAll(".nav-link").forEach(b =>
  b.addEventListener("click", () => showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b =>
  b.addEventListener("click", () => showPage(b.dataset.go)));
$("mobileMenu").addEventListener("click", () => $("sidebar").classList.toggle("mobile-open"));
$("headerLogin").addEventListener("click", signIn);
$("profileLogin").addEventListener("click", signIn);
$("profileLogout").addEventListener("click", signOut);
$("discordConnect").addEventListener("click", signIn);
$("epicConnect").addEventListener("click", () => location.href = "/api/epic?action=login");
$("createTrade").addEventListener("click", openCreateTrade);
$("refreshTrades").addEventListener("click", () => loadTrades(true));
$("loadMoreTrades").addEventListener("click", () => { state.tradeLimit += 24; loadTrades(); });
$("tradeSearch").addEventListener("input", renderTrades);
$("tradeFilter").addEventListener("change", renderTrades);
$("awardSearch").addEventListener("input", renderAwards);
$("awardFilter").addEventListener("change", renderAwards);
$("spriteSearch").addEventListener("input", renderSprites);
$("seasonSelect").addEventListener("change", renderSprites);
$("refreshInbox").addEventListener("click", loadInbox);
$("refreshReports").addEventListener("click", loadReports);
$("modalClose").addEventListener("click", closeModal);
$("modalBackdrop").addEventListener("click", e => {
  if (e.target === $("modalBackdrop")) closeModal();
});

function openModal(title, description, html, onSubmit) {
  $("modalContent").innerHTML =
    `<h2>${esc(title)}</h2><p>${esc(description || "")}</p>${html}`;
  $("modalBackdrop").classList.add("open");
  $("modalBackdrop").setAttribute("aria-hidden", "false");
  const form = $("modalContent").querySelector("form");
  if (form && onSubmit) form.addEventListener("submit", onSubmit);
}
function closeModal() {
  $("modalBackdrop").classList.remove("open");
  $("modalBackdrop").setAttribute("aria-hidden", "true");
  $("modalContent").innerHTML = "";
}

async function signIn() {
  if (!db?.auth) {
    toast("Supabase is not configured. Check supabase-config.js.", true);
    return;
  }
  const redirect = location.origin + location.pathname;
  const { error } = await db.auth.signInWithOAuth({
    provider: "discord", options: { redirectTo: redirect }
  });
  if (error) toast("Discord sign-in failed: " + error.message, true);
}
async function signOut() {
  if (!db?.auth) return;
  const { error } = await db.auth.signOut();
  if (error) { toast(error.message, true); return; }
  state.user = null;
  state.profile = null;
  state.role = "user";
  state.awardProgress = {};
  state.spriteStates = {};
  updateAccount();
  await Promise.all([loadAwards(), loadSpriteStates()]);
  toast("Signed out.");
  showPage("home");
}
async function getSession() {
  if (!db?.auth) return null;
  const { data, error } = await db.auth.getSession();
  if (error) throw error;
  return data.session;
}
async function syncProfile() {
  if (!state.user) return;
  const u = state.user, meta = u.user_metadata || {};
  const username = String(meta.full_name || meta.name || meta.username ||
    ("Player " + u.id.slice(0, 6))).slice(0, 60);
  const avatar = meta.avatar_url || meta.picture || null;
  const { data, error } = await db.from("profiles")
    .select("id,username,avatar_url,role").eq("id", u.id).maybeSingle();
  if (error) {
    console.warn("Profile lookup:", error.message);
    state.profile = { id:u.id, username, avatar_url:avatar, role:"user" };
    state.role = "user";
    updateAccount();
    return;
  }
  if (data) {
    state.profile = data;
    state.role = String(data.role || "user").toLowerCase();
    const patch = await db.from("profiles")
      .update({ username, avatar_url:avatar }).eq("id", u.id);
    if (patch.error) console.warn("Profile update:", patch.error.message);
  } else {
    const payload = { id:u.id, username, avatar_url:avatar, role:"user" };
    const created = await db.from("profiles")
      .insert(payload).select("id,username,avatar_url,role").single();
    if (created.error) {
      console.warn("Profile create:", created.error.message);
      state.profile = payload;
      state.role = "user";
    } else {
      state.profile = created.data;
      state.role = "user";
    }
  }
  updateAccount();
}
function updateAccount() {
  const name = state.profile?.username || "Guest";
  const avatar = state.profile?.avatar_url || "";
  $("sideName").textContent = name;
  $("sideRole").textContent = state.user ? state.role.toUpperCase() : "Not signed in";
  $("sideAvatar").textContent = name.slice(0, 1).toUpperCase();
  $("headerLogin").textContent = state.user ? "Account" : "Sign in";
  $("profileLogin").hidden = !!state.user;
  $("profileLogout").hidden = !state.user;
  $("profileName").textContent = name;
  $("profileRole").textContent = state.user ? state.role : "Guest";
  $("profileEmail").textContent = state.user
    ? (state.user.email || "Signed in with Discord")
    : "Sign in to manage your profile.";
  $("profileAvatar").textContent = name.slice(0, 1).toUpperCase();
  const providers = [
    state.user?.app_metadata?.provider,
    ...(state.user?.identities || []).map(x => x.provider)
  ];
  $("discordState").textContent = providers.includes("discord")
    ? "Connected" : "Sign in with Discord to connect";
  document.querySelectorAll(".moderator-only").forEach(x => x.hidden = !canModerate());
  for (const id of ["sideAvatar", "profileAvatar"]) {
    const el = $(id);
    el.style.backgroundImage = avatar ? `url("${avatar}")` : "";
    el.style.backgroundSize = "cover";
    if (avatar) el.textContent = "";
  }
}
async function init() {
  if (!db?.auth) {
    $("connectionState").textContent = "Supabase not configured";
    toast("Missing Supabase client configuration.", true);
    await Promise.all([loadAwards(), loadSpriteStates()]);
    return;
  }
  try {
    const session = await getSession();
    state.user = session?.user || null;
    if (state.user) await syncProfile();
    $("connectionState").classList.add("online");
    $("connectionState").innerHTML = "<i></i> Database connected";
    await Promise.all([loadTrades(), loadAwards(), loadSpriteStates(), loadEpic()]);
    db.auth.onAuthStateChange((_event, session) => {
      state.user = session?.user || null;
      setTimeout(async () => {
        if (state.user) await syncProfile();
        else { state.profile = null; state.role = "user"; }
        state.awardProgress = {};
        state.spriteStates = {};
        updateAccount();
        await Promise.all([loadTrades(), loadAwards(), loadSpriteStates()]);
      }, 0);
    });
    updateAccount();
  } catch (e) {
    toast("Startup error: " + e.message, true);
    $("connectionState").textContent = "Connection error";
  }
}
async function requireUser() {
  if (!state.user) { toast("Sign in with Discord first.", true); return false; }
  return true;
}

/* TRADING PLAZA */
function parseTrade(row) {
  const raw = String(row.description || "");
  if (/^\[TRADE\]/i.test(raw)) {
    const line = k => (raw.match(new RegExp("^" + k + ":\\s*(.*)$", "im")) || [])[1] || "";
    const note = (raw.match(/^NOTE:\s*(.*)$/im) || [])[1] || "";
    return { type:"trade", give:line("YOU GIVE"), get:line("YOU GET"), note };
  }
  const m = raw.match(/^\[(OFFERING|LOOKING)\]\s*/i);
  return {
    type:m ? (m[1].toLowerCase() === "offering" ? "offering" : "looking") : "offering",
    body:m ? raw.slice(m[0].length) : raw, give:"", get:"", note:""
  };
}
async function loadTrades() {
  if (!db) return;
  $("tradeStatus").textContent = "Loading live listings…";
  const { data, error } = await db.from("trade_listings")
    .select("id,owner_id,title,description,status,created_at")
    .eq("status", "open").order("created_at", { ascending:false }).limit(state.tradeLimit);
  if (error) {
    $("tradeStatus").textContent = "Could not load live trades: " + error.message;
    $("tradeGrid").innerHTML =
      '<div class="empty-state">Check the trade_listings table and its Supabase RLS policies.</div>';
    return;
  }
  state.trades = data || [];
  const ids = [...new Set(state.trades.map(x => x.owner_id).filter(Boolean))];
  const profiles = {};
  if (ids.length) {
    const p = await db.from("profiles").select("id,username,avatar_url,role").in("id", ids);
    if (!p.error) (p.data || []).forEach(x => profiles[x.id] = x);
  }
  state.tradeProfiles = profiles;
  $("tradeStatus").textContent = "Live listings from Supabase";
  $("tradeTotal").textContent = state.trades.length + " listings";
  $("statTrades").textContent = state.trades.length;
  renderTrades();
  $("homeTrades").innerHTML = state.trades.slice(0, 4).map(tradeCard).join("") ||
    '<div class="empty-state">No live trades yet.</div>';
}
function tradeCard(row) {
  const p = state.tradeProfiles?.[row.owner_id] || {};
  const owner = p.username || "Plaza trader", parsed = parseTrade(row);
  const own = state.user?.id === row.owner_id;
  const left = parsed.type === "trade" ? parsed.give :
    (parsed.type === "offering" ? parsed.body : "—");
  const right = parsed.type === "trade" ? parsed.get :
    (parsed.type === "looking" ? parsed.body : "—");
  const label = parsed.type === "trade" ? "SPRITE EXCHANGE" :
    parsed.type === "offering" ? "OFFERING" : "LOOKING FOR";
  return `<article class="trade-card">
    <div class="trade-card-head"><div class="trader">
      <div class="trader-avatar">${esc(owner.slice(0,1).toUpperCase())}</div>
      <div><b>${esc(owner)}</b><small>Plaza trader · ${esc(when(row.created_at))}</small></div>
    </div><span class="status-tag">${label}</span></div>
    <h3 class="trade-title">${esc(row.title || "Sprite trade")}</h3>
    <div class="exchange">
      <div class="exchange-side"><b>YOU GIVE</b><span>${esc(left || "Details not provided")}</span></div>
      <div class="exchange-arrow">⇄</div>
      <div class="exchange-side"><b>YOU GET</b><span>${esc(right || "Details not provided")}</span></div>
    </div>
    ${parsed.note ? `<p class="trade-note">${esc(parsed.note)}</p>` : ""}
    <div class="trade-footer"><small>${own ? "Your listing" : "Community listing"}</small>
      <div class="trade-actions">
        ${own
          ? `<button class="btn btn-secondary" onclick="window.fpCloseTrade('${esc(row.id)}')">Close</button>`
          : `<button class="btn btn-primary" onclick="window.fpMessage('${esc(row.id)}','${esc(row.owner_id)}','${esc(owner)}')">Message</button>`}
        <button class="btn btn-secondary" onclick="window.fpReport('${esc(row.id)}','${esc(row.owner_id)}')">Report</button>
      </div>
    </div>
  </article>`;
}
function renderTrades() {
  const q = $("tradeSearch").value.trim().toLowerCase(), filter = $("tradeFilter").value;
  const rows = state.trades.filter(r => {
    const p = parseTrade(r);
    const text = [r.title, r.description, state.tradeProfiles?.[r.owner_id]?.username]
      .join(" ").toLowerCase();
    return (!q || text.includes(q)) && (filter === "all" || p.type === filter);
  });
  $("tradeGrid").innerHTML = rows.map(tradeCard).join("") ||
    '<div class="empty-state">No matching listings. Try another search or create a trade.</div>';
}
async function openCreateTrade() {
  if (!await requireUser()) return;
  openModal("Create a trade", "Publish an offer to the community.",
    `<form class="form-grid" id="createTradeForm">
      <label>Trade title<input name="title" maxlength="90" required placeholder="e.g. Looking for rare variants"></label>
      <label>Trade type<select name="type">
        <option value="trade">Sprite exchange</option><option value="offering">Offering</option>
        <option value="looking">Looking for</option>
      </select></label>
      <label>You give<textarea name="give" maxlength="500" required></textarea></label>
      <label>You get<textarea name="get" maxlength="500" required></textarea></label>
      <label>Note (optional)<textarea name="note" maxlength="500"></textarea></label>
      <div class="modal-actions"><button type="button" class="btn btn-secondary" id="cancelModal">Cancel</button>
      <button class="btn btn-primary">Publish listing</button></div>
    </form>`, async e => {
      e.preventDefault();
      const f = new FormData(e.target), type = String(f.get("type"));
      const title = String(f.get("title")).trim(), give = String(f.get("give")).trim();
      const get = String(f.get("get")).trim(), note = String(f.get("note")).trim();
      let description = type === "trade"
        ? "[TRADE]\nYOU GIVE: " + give + "\nYOU GET: " + get
        : "[" + type.toUpperCase() + "] " + (type === "offering" ? give : get);
      if (note) description += "\nNOTE: " + note;
      const { error } = await db.from("trade_listings")
        .insert({ owner_id:state.user.id, title, description, status:"open" });
      if (error) { toast("Could not publish: " + error.message, true); return; }
      closeModal(); toast("Trade published."); await loadTrades();
    });
  $("cancelModal").onclick = closeModal;
}
window.fpCloseTrade = async id => {
  if (!await requireUser()) return;
  if (!confirm("Close this listing?")) return;
  const { error } = await db.from("trade_listings").update({ status:"closed" })
    .eq("id", id).eq("owner_id", state.user.id);
  if (error) { toast(error.message, true); return; }
  toast("Listing closed."); loadTrades();
};
window.fpMessage = async (listingId, ownerId, ownerName) => {
  if (!await requireUser()) return;
  openModal("Message " + ownerName, "Messages are stored in the trade_messages table.",
    `<div id="chatLog" class="inbox-list">Loading messages…</div>
     <form id="chatForm" class="form-grid">
       <label>Message<textarea name="message" maxlength="1200" required></textarea></label>
       <div class="modal-actions"><button class="btn btn-primary">Send message</button></div>
     </form>`, async e => {
      e.preventDefault();
      const message = String(new FormData(e.target).get("message")).trim();
      if (!message) return;
      const { error } = await db.from("trade_messages")
        .insert({ listing_id:listingId, sender_id:state.user.id, message });
      if (error) { toast(error.message, true); return; }
      e.target.reset(); loadChat(listingId);
    });
  await loadChat(listingId);
};
async function loadChat(id) {
  const el = $("chatLog");
  if (!el) return;
  const { data, error } = await db.from("trade_messages")
    .select("id,sender_id,message,created_at").eq("listing_id", id)
    .order("created_at", { ascending:true }).limit(150);
  if (error) { el.textContent = "Could not load messages: " + error.message; return; }
  const ids = [...new Set((data || []).map(x => x.sender_id))], names = {};
  if (ids.length) {
    const p = await db.from("profiles").select("id,username").in("id", ids);
    if (!p.error) (p.data || []).forEach(x => names[x.id] = x.username);
  }
  el.innerHTML = (data || []).map(m =>
    `<div class="inbox-row"><div><b>${esc(names[m.sender_id] ||
      (m.sender_id === state.user.id ? "You" : "Player"))}</b>
      <small>${esc(m.message)} · ${esc(when(m.created_at))}</small></div></div>`
  ).join("") || '<div class="empty-state">No messages yet.</div>';
}
window.fpReport = async (listingId, targetId) => {
  if (!await requireUser()) return;
  openModal("Report listing", "Reports are sent to the staff moderation queue.",
    `<form class="form-grid" id="reportForm">
      <label>Reason<select name="category">
        <option>Scam or misleading listing</option><option>Harassment or abusive behavior</option>
        <option>Impersonation</option><option>Other</option>
      </select></label>
      <label>Details<textarea name="description" maxlength="1500" required></textarea></label>
      <div class="modal-actions"><button class="btn btn-primary">Submit report</button></div>
    </form>`, async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const { error } = await db.from("reports").insert({
        reporter_id:state.user.id, reported_user_id:targetId,
        category:String(f.get("category")),
        description:"Listing " + listingId + ": " + String(f.get("description")).trim(),
        status:"open"
      });
      if (error) { toast("Report failed: " + error.message, true); return; }
      closeModal(); toast("Report submitted to moderation.");
    });
};
async function loadInbox() {
  if (!await requireUser()) return;
  $("inboxList").innerHTML = '<div class="loading-card">Loading conversations…</div>';
  const { data, error } = await db.from("trade_messages")
    .select("listing_id,sender_id,message,created_at")
    .order("created_at", { ascending:false }).limit(250);
  if (error) {
    $("inboxList").innerHTML = `<div class="empty-state">Could not load inbox: ${esc(error.message)}</div>`;
    return;
  }
  const latest = {};
  (data || []).forEach(m => { if (!latest[m.listing_id]) latest[m.listing_id] = m; });
  const ids = Object.keys(latest);
  if (!ids.length) {
    $("inboxList").innerHTML = '<div class="empty-state">No conversations yet.</div>';
    $("inboxBadge").textContent = "0";
    return;
  }
  const { data:listings, error:le } = await db.from("trade_listings")
    .select("id,title,status,owner_id").in("id", ids);
  if (le) { $("inboxList").innerHTML = `<div class="empty-state">${esc(le.message)}</div>`; return; }
  const map = {};
  (listings || []).forEach(x => map[x.id] = x);
  const visible = ids.filter(id => map[id] &&
    (map[id].owner_id === state.user.id || latest[id].sender_id === state.user.id));
  $("inboxBadge").textContent = visible.length;
  $("inboxList").innerHTML = visible.map(id =>
    `<div class="inbox-row"><div><b>${esc(map[id].title || "Trade conversation")}</b>
      <small>${esc(latest[id].message)} · ${esc(when(latest[id].created_at))}</small></div>
      <button class="btn btn-secondary" onclick="window.fpMessage('${esc(id)}','${esc(map[id].owner_id)}','Trader')">Open</button>
    </div>`
  ).join("") || '<div class="empty-state">No conversations yet.</div>';
}

/* INFINITE PLAZA — fixed catalogue of 104 built-in awards */
const AWARD_SPRITES = [
  "8bit","adventure","birthday","blinky","bush","crash","crown","deer",
  "dumpsterdive","honey","jackrabbit","jonesy","killswitch","klombo",
  "morgana","onewishwillow","onigiri","overshield","pond","shadow",
  "sonic","spookydash","stormscout","tails","vampire","xray"
];
const AWARD_TYPES = [
  { id:"bountyhunter", name:"Bounty Hunter" },
  { id:"cheatmaster", name:"Cheat Master" },
  { id:"loothacker", name:"Loot Hacker" },
  { id:"trickortreat", name:"Trick or Treat" }
];
const AWARD_CATALOGUE = AWARD_SPRITES.flatMap(sprite =>
  AWARD_TYPES.map(type => ({
    id:sprite + "_" + type.id,
    name:sprite + " — " + type.name,
    image:"./Images/s4_" + sprite + "_" + type.id + ".webp"
  }))
);
async function loadAwards() {
  state.awards = AWARD_CATALOGUE;
  state.awardProgress = {};
  if (state.user && db) {
    const { data, error } = await db.from("infinite_award_progress")
      .select("award_key,completed").eq("user_id", state.user.id);
    if (error) {
      $("awardList").innerHTML =
        `<div class="empty-state">Could not load award progress: ${esc(error.message)}. Run supabase/v2.sql.</div>`;
      renderAwardStats();
      return;
    }
    (data || []).forEach(row => state.awardProgress[row.award_key] = !!row.completed);
  }
  renderAwards();
}
function renderAwardStats() {
  const done = AWARD_CATALOGUE.filter(a => state.awardProgress[a.id]).length;
  const total = AWARD_CATALOGUE.length, pct = total ? Math.round(done / total * 100) : 0;
  $("awardDone").textContent = done;
  $("awardTotal").textContent = total;
  $("awardPercent").textContent = pct + "%";
  $("awardBar").style.width = pct + "%";
  $("statAwards").textContent = done;
}
function renderAwards() {
  const q = $("awardSearch").value.trim().toLowerCase(), filter = $("awardFilter").value;
  const rows = AWARD_CATALOGUE.filter(a => {
    const done = !!state.awardProgress[a.id];
    return (!q || a.name.toLowerCase().includes(q)) &&
      (filter === "all" || (filter === "done" && done) || (filter === "todo" && !done));
  });
  renderAwardStats();
  $("awardList").innerHTML = rows.map(a => {
    const done = !!state.awardProgress[a.id];
    return `<label class="award-card ${done ? "done" : ""}">
      <img src="${a.image}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
      <span class="award-card-copy"><b>${esc(a.name)}</b><small>${done ? "Completed" : "Not completed"}</small></span>
      <input type="checkbox" ${done ? "checked" : ""} ${!state.user ? "disabled" : ""}
        onchange="window.fpToggleAward('${a.id}',this.checked)">
    </label>`;
  }).join("") || '<div class="empty-state">No awards match this filter.</div>';
  if (!state.user) {
    $("awardList").insertAdjacentHTML("afterbegin",
      '<div class="notice notice-info">Sign in with Discord to save your award progress.</div>');
  }
}
window.fpToggleAward = async (key, completed) => {
  if (!await requireUser()) return;
  const previous = !!state.awardProgress[key];
  state.awardProgress[key] = !!completed;
  renderAwards();
  const { error } = await db.from("infinite_award_progress").upsert({
    user_id:state.user.id, award_key:key, completed:!!completed,
    updated_at:new Date().toISOString()
  }, { onConflict:"user_id,award_key" });
  if (error) {
    state.awardProgress[key] = previous;
    renderAwards();
    toast("Could not save award: " + error.message, true);
  }
};

/* SPRITE PLAZA — independent status for every sprite variant */
function spriteData() { return window.SPRITE_DATA || {}; }
function spriteVariantImage(sprite, variant) {
  const key = variant.key === "normal" ? "basic" :
    variant.key === "gummy" ? "candy" : variant.key;
  return "./" + String(sprite.image || "").replace(/^\.?\//, "")
    .replace(/_basic\.webp$/i, "_" + key + ".webp");
}
function spriteItemKey(season, sprite, variant) {
  return season + ":" + sprite.id + ":" + variant.key;
}
function updateSpriteStats() {
  const values = Object.values(state.spriteStates);
  const count = status => values.filter(x => x === status).length;
  const el = $("spriteCollectionStats");
  if (el) el.innerHTML =
    `<span>Obtained <b>${count("obtained")}</b></span>
     <span>Mastered <b>${count("mastered")}</b></span>
     <span>Lost <b>${count("lost")}</b></span>`;
}
async function loadSpriteStates() {
  state.spriteStates = {};
  if (state.user && db) {
    const { data, error } = await db.from("sprite_collection")
      .select("item_key,status").eq("user_id", state.user.id);
    if (error) {
      $("spriteGroups").innerHTML =
        `<div class="empty-state">Could not load collection: ${esc(error.message)}. Run supabase/v2.sql.</div>`;
      updateSpriteStats();
      return;
    }
    (data || []).forEach(row => state.spriteStates[row.item_key] = row.status);
  }
  renderSprites();
}
function renderSprites() {
  const data = spriteData(), keys = Object.keys(data), select = $("seasonSelect");
  const previous = select.value || "all";
  if (!select.dataset.ready) {
    select.innerHTML = '<option value="all">All seasons</option>' +
      keys.map(k => `<option value="${esc(k)}">${esc(window.SPRITE_CATEGORY_LABELS?.[k] || k)}</option>`).join("");
    select.dataset.ready = "1";
    select.value = previous;
  }
  const season = select.value || "all", q = $("spriteSearch").value.trim().toLowerCase();
  const selected = season === "all" ? keys : [season];
  let shown = 0;
  const html = selected.map(k => {
    const rows = (data[k] || []).filter(s => !q || s.name.toLowerCase().includes(q));
    const variants = rows.reduce((n, s) => n + (s.variants || []).length, 0);
    shown += variants;
    if (!rows.length) return "";
    return `<section class="sprite-season">
      <div class="sprite-season-head"><h3>${esc(window.SPRITE_CATEGORY_LABELS?.[k] || k)}</h3>
      <small>${rows.length} Sprites · ${variants} variants</small></div>
      <div class="sprite-grid">${rows.map(s => {
        const variantRows = (s.variants || []).map(v => {
          const key = spriteItemKey(k, s, v), status = state.spriteStates[key] || "none";
          const image = spriteVariantImage(s, v);
          return `<div class="sprite-variant">
            <img src="${esc(image)}" alt="" loading="lazy"
              onerror="this.onerror=null;this.src='./${esc(s.image).replace(/^\.\//, "")}'">
            <div class="sprite-variant-info"><b>${esc(v.name || v.key)}</b>
              <select aria-label="${esc(s.name + " " + v.name + " status")}"
                ${!state.user ? "disabled" : ""}
                onchange="window.fpSetSpriteStatus('${esc(key)}',this.value)">
                <option value="none" ${status === "none" ? "selected" : ""}>Not obtained</option>
                <option value="obtained" ${status === "obtained" ? "selected" : ""}>Obtained</option>
                <option value="mastered" ${status === "mastered" ? "selected" : ""}>Mastered</option>
                <option value="lost" ${status === "lost" ? "selected" : ""}>Lost</option>
              </select>
            </div>
          </div>`;
        }).join("");
        return `<article class="sprite-item">
          <div class="sprite-item-head"><img src="./${esc(s.image).replace(/^\.\//, "")}"
            alt="" loading="lazy"><div><b>${esc(s.name)}</b><small>${esc(s.rarity || "")}</small></div></div>
          ${s.desc ? `<p class="sprite-description">${esc(s.desc)}</p>` : ""}
          <div class="sprite-variants">${variantRows}</div>
        </article>`;
      }).join("")}</div>
    </section>`;
  }).join("");
  const total = Object.values(data).reduce((n, a) =>
    n + a.reduce((m, s) => m + (s.variants || []).length, 0), 0);
  $("spriteGroups").innerHTML = html ||
    '<div class="empty-state">No sprites match your search.</div>';
  $("catalogueCount").textContent = shown + " variants shown · " + total + " total";
  $("statSprites").textContent = total;
  updateSpriteStats();
}
window.fpSetSpriteStatus = async (key, status) => {
  if (!await requireUser()) return;
  if (!["none", "obtained", "mastered", "lost"].includes(status)) return;
  const previous = state.spriteStates[key] || "none";
  if (status === "none") delete state.spriteStates[key];
  else state.spriteStates[key] = status;
  updateSpriteStats();
  const result = status === "none"
    ? await db.from("sprite_collection").delete()
        .eq("user_id", state.user.id).eq("item_key", key)
    : await db.from("sprite_collection").upsert({
        user_id:state.user.id, item_key:key, status,
        updated_at:new Date().toISOString()
      }, { onConflict:"user_id,item_key" });
  if (result.error) {
    if (previous === "none") delete state.spriteStates[key];
    else state.spriteStates[key] = previous;
    renderSprites();
    toast("Could not save Sprite status: " + result.error.message, true);
  }
};

/* EPIC — this endpoint currently supports profile OAuth only */
async function loadEpic() {
  try {
    const r = await fetch("/api/epic?action=me", { credentials:"same-origin" });
    const d = await r.json();
    if (r.ok && d.loggedIn) {
      state.epic = d;
      $("epicState").textContent = "Connected as " + (d.name || "Epic Player");
      $("epicConnect").textContent = "Connected";
    } else {
      $("epicState").textContent = "Not connected";
      $("epicConnect").textContent = "Connect";
    }
  } catch {
    $("epicState").textContent = "Epic status unavailable";
  }
}

/* STAFF REPORTS */
async function loadReports() {
  if (!canModerate()) { toast("Staff access required.", true); return; }
  const { data, error } = await db.from("reports")
    .select("id,reporter_id,reported_user_id,category,description,status,created_at")
    .order("created_at", { ascending:false }).limit(100);
  if (error) { $("reportList").innerHTML = `<div class="empty-state">${esc(error.message)}</div>`; return; }
  $("reportList").innerHTML = (data || []).map(r =>
    `<article class="report-row"><div><b>${esc(r.category)} · ${esc(r.status)}</b>
      <small>Target: ${esc(r.reported_user_id || "Unknown")} · ${esc(when(r.created_at))}
      <br>${esc(r.description || "")}</small></div>
      <button class="btn btn-secondary" onclick="window.fpResolveReport('${esc(r.id)}')">Resolve</button>
    </article>`
  ).join("") || '<div class="empty-state">No reports.</div>';
}
window.fpResolveReport = async id => {
  if (!canModerate()) return;
  const { error } = await db.from("reports").update({ status:"resolved" }).eq("id", id);
  if (error) { toast(error.message, true); return; }
  await db.from("moderation_actions").insert({
    moderator_id:state.user.id, report_id:id, action:"resolve", notes:"Resolved from Plaza V2"
  });
  toast("Report resolved.");
  loadReports();
};

init();
})();
