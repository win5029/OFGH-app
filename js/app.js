// OneFootball Games Hub — MVP single-page router
// Zero dependencies. Works from file:// and GitHub Pages.

const STORAGE_KEY = "ofgh.session.v1";

const GAMES = [
  { id: "daily-quiz",  name: "Daily Quiz",       status: "New",       emoji: "🧠", art: "daily-quiz",
    desc: "A new football quiz every day. Answer 10 questions, climb the leaderboard, win $OFC." },
  { id: "podium",      name: "OnePodium",        status: "New",       emoji: "🏆", art: "podium",
    desc: "Pick the three players who'll finish top of the podium this matchday." },
  { id: "striker",     name: "Club Striker",     status: "Play again", emoji: "⚽", art: "striker",
    desc: "Rapid-fire finishing challenge. Out-score the clock." },
  { id: "grid",        name: "Football Grid",    status: "New",       emoji: "#️⃣", art: "grid",
    desc: "A daily 3×3 grid. Guess a player who has played for both clubs in each cell." },
  { id: "guess",       name: "Guess the Player", status: "New",       emoji: "❓", art: "guess",
    desc: "A career of clubs is revealed one by one. Name the player." },
  { id: "connections", name: "Footy Connections",status: "New",       emoji: "🔗", art: "connections",
    desc: "Group 16 items into four sets of four. One daily puzzle." },
  { id: "fantasy",     name: "OneFantasy",       status: "New",       emoji: "👕", art: "fantasy",
    desc: "Build a dream XI using ICONS and compete with friends." },
  { id: "predict",     name: "OnePredict",       status: "New",       emoji: "📈", art: "predict",
    desc: "Prediction markets across the football world." },
  { id: "fifa",        name: "FIFA Rivals",      status: "Partner",   emoji: "🎮", art: "fifa",
    desc: "Jump into FIFA Rivals and earn OFGH rewards." },
  { id: "roblox",      name: "Roblox",           status: "Partner",   emoji: "🧱", art: "roblox",
    desc: "OneFootball experiences inside Roblox." },
  { id: "raffle",      name: "Raffle",           status: "Soon",      emoji: "🎟️", art: "raffle",
    desc: "Weekly raffles with $OFC prize pools." },
];

// --- Session ---
function loadSession() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
  catch { return null; }
}
function saveSession(s) { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }
function clearSession() { localStorage.removeItem(STORAGE_KEY); }

function fakeWalletAddress() {
  const hex = "0123456789abcdef";
  let a = "0x";
  for (let i = 0; i < 4; i++) a += hex[Math.floor(Math.random()*16)];
  let b = "";
  for (let i = 0; i < 4; i++) b += hex[Math.floor(Math.random()*16)];
  return `${a}...${b.toUpperCase()}`;
}

// --- Router ---
const main = document.getElementById("app-main");
const tabbar = document.getElementById("tabbar");

function navigate(route) {
  const [name, param] = route.split("/");
  location.hash = "#/" + (param ? `${name}/${param}` : name);
}

function currentRoute() {
  const h = location.hash.replace(/^#\/?/, "");
  return h || "";
}

function render() {
  const route = currentRoute();
  const sess = loadSession();
  main.scrollTo?.(0, 0);
  window.scrollTo?.(0, 0);

  // Route map
  if (!route) {
    // If logged in, show Hub; else Splash
    return sess ? renderHub(sess) : renderLanding();
  }
  const [name, param] = route.split("/");
  if (name === "login")         return renderLoginOF();
  if (name === "wallet")        return renderLoginWallet();
  if (name === "welcome")       return sess ? renderWelcome(sess) : renderLanding();
  if (name === "hub")           return sess ? renderHub(sess) : renderLanding();
  if (name === "game")          return renderGame(param);
  if (name === "leaderboard")   return renderSoon("Leaderboard", "Season standings will appear here once live matches start counting.");
  if (name === "rewards")       return renderSoon("Rewards", "Your $OFC rewards, streaks and badges — coming soon.");
  if (name === "about")         return renderAbout();
  if (name === "matches")       return renderSoon("Matches", "Live and upcoming football fixtures will appear here.");
  if (name === "live")          return renderSoon("Live", "Live match streams, stats and play-along mini-games.");
  if (name === "shop")          return renderSoon("Shop", "Jerseys, ICONS and merch paid with $OFC.");
  return renderLanding();
}

// --- Views ---
function setTabbar(visible) {
  tabbar.hidden = !visible;
  if (visible) {
    const route = currentRoute().split("/")[0] || "hub";
    tabbar.querySelectorAll(".tab").forEach(t => {
      t.classList.toggle("active", t.dataset.route === route || (route === "hub" && t.dataset.route === "hub"));
    });
  }
}

function renderLanding() {
  setTabbar(false);
  main.innerHTML = `
    <section class="landing">
      <div class="hero">
        <div class="hero-art">
          <svg class="boot" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="lb" x1="0" x2="1"><stop offset="0" stop-color="#6ad1ff"/><stop offset="1" stop-color="#a259ff"/></linearGradient>
              <linearGradient id="lb2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff5ec7"/><stop offset="1" stop-color="#7a1b4b"/></linearGradient>
            </defs>
            <path d="M30 160 C 60 120, 110 90, 170 90 C 230 90, 300 110, 340 120 C 360 124, 370 134, 370 150 L 370 180 C 370 200, 340 210, 310 210 L 90 210 C 60 210, 30 200, 20 180 Z" fill="url(#lb)" stroke="#0a1220" stroke-width="3"/>
            <path d="M90 210 L 100 240 L 120 240 L 116 218 Z M200 210 L 210 240 L 230 240 L 226 218 Z M300 210 L 310 240 L 330 240 L 326 218 Z" fill="url(#lb2)"/>
            <path d="M120 120 L 230 100" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <svg class="ball" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <radialGradient id="bg" cx=".35" cy=".35" r=".9">
                <stop offset="0" stop-color="#b98cff"/>
                <stop offset="1" stop-color="#1a0a3a"/>
              </radialGradient>
            </defs>
            <circle cx="80" cy="80" r="72" fill="url(#bg)" stroke="#000" stroke-width="3"/>
            <polygon points="80,48 96,60 90,80 70,80 64,60" fill="#0a0020" stroke="#fff" stroke-width="2"/>
            <polygon points="110,70 126,86 120,110 98,106 96,84" fill="#0a0020" stroke="#fff" stroke-width="2"/>
            <polygon points="50,70 34,86 40,110 62,106 64,84" fill="#0a0020" stroke="#fff" stroke-width="2"/>
            <polygon points="80,110 64,126 80,140 96,126" fill="#0a0020" stroke="#fff" stroke-width="2"/>
          </svg>
        </div>
      </div>
      <div class="intro">
        <div class="title">
          <span class="one">ONEFOOTBALL</span>
          <span class="hub">GAMES HUB</span>
        </div>
        <p class="tagline">Your new football playground.<br/>Quick games, big thrills, endless rewards, all in one spot.</p>
        <div class="ctas">
          <button class="btn primary" data-action="login-of">
            <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path d="M8 6 h8 l-4 16 h-4 l4-12 h-4 z" fill="#000"/><circle cx="22" cy="22" r="2.3" fill="#000"/></svg>
            Login with OneFootball
          </button>
          <button class="btn secondary" data-action="login-wallet">Login with Wallet</button>
        </div>
        <p class="guest">JUST CURIOUS? THEN <a href="#/hub" data-action="guest">PLAY AS GUEST</a></p>
      </div>
    </section>
  `;
}

function renderLoginOF() {
  setTabbar(false);
  main.innerHTML = `
    <section class="view">
      <div class="auth-brand">
        <div class="one-logo">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <path d="M40 22 h26 l-14 56 h-14 l14-42 h-14 z" fill="#fff"/>
            <circle cx="82" cy="82" r="10" fill="#fff"/>
          </svg>
        </div>
      </div>
      <h1 class="auth-title">Login with OneFootball</h1>
      <p class="auth-sub">Access your account and OFC tokens.</p>
      <div class="auth-list">
        <button class="auth-btn apple" data-login="Apple">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.455 2.24-1.2 3.04-.8.89-2.1 1.58-3.18 1.5-.14-1.1.41-2.26 1.14-3.02.82-.86 2.16-1.52 3.24-1.52zM20.5 17.28c-.58 1.3-.85 1.87-1.6 3-1.05 1.58-2.54 3.54-4.38 3.56-1.63.02-2.05-1.06-4.27-1.05-2.22.02-2.68 1.06-4.31 1.05-1.84-.02-3.25-1.79-4.3-3.38C-.5 16.65-.37 11.2 2.72 8.88c1.23-.93 2.88-1.44 4.4-1.44 1.55 0 2.53.85 3.82.85 1.26 0 2.02-.85 3.82-.85 1.37 0 2.8.75 3.85 2.04-3.39 1.86-2.83 6.68.88 7.8z"/></svg>
          Continue with Apple
        </button>
        <button class="auth-btn email" data-login="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
          Continue with Email
        </button>
        <button class="auth-btn facebook" data-login="Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 10-11.56 9.88v-7h-2.2v-2.88h2.2V9.5c0-2.17 1.3-3.37 3.27-3.37.95 0 1.94.17 1.94.17v2.13h-1.09c-1.08 0-1.41.67-1.41 1.35v1.62h2.41l-.39 2.88h-2.02v7A10 10 0 0022 12z"/></svg>
          Continue with Facebook
        </button>
        <button class="auth-btn google" data-login="Google">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.6 12.23c0-.66-.06-1.3-.17-1.9H12v3.6h5.4a4.62 4.62 0 01-2 3.02v2.52h3.23c1.89-1.74 2.97-4.3 2.97-7.24z"/><path fill="#fff" d="M12 22c2.7 0 4.97-.9 6.63-2.44l-3.23-2.52c-.9.6-2.04.95-3.4.95-2.62 0-4.84-1.77-5.63-4.15H3.05v2.6A9.99 9.99 0 0012 22z"/></svg>
          Continue with Google
        </button>
      </div>
      <p class="auth-hint">FORGOT PASSWORD? <a href="#" data-action="forgot">RECOVER IT NOW!</a></p>
    </section>
  `;
}

function renderLoginWallet() {
  setTabbar(false);
  const wallets = [
    { id: "walletconnect", name: "WalletConnect", color: "#3b99fc", letter: "W", primary: true },
    { id: "coinbase",      name: "Coinbase",      color: "#1652f0", letter: "C" },
    { id: "metamask",      name: "MetaMask",      color: "#e2761b", letter: "M" },
    { id: "rainbow",       name: "Rainbow",       color: "linear-gradient(180deg,#ff5ec7,#ffcc00,#22c55e,#3b82f6)", letter: "" },
    { id: "trust",         name: "Trust Wallet",  color: "#3375bb", letter: "T" },
    { id: "argent",        name: "Argent",        color: "#ff875b", letter: "A" },
    { id: "ledger",        name: "Ledger",        color: "#111",    letter: "L" },
  ];
  const rows = wallets.map(w => `
    <button class="auth-btn wallet ${w.primary ? 'walletconnect' : ''}" data-wallet="${w.name}">
      <span class="badge" style="background:${w.color};color:#fff;">${w.letter || ''}</span>
      <span>${w.name}</span>
    </button>
  `).join("");
  main.innerHTML = `
    <section class="view">
      <h1 class="auth-title" style="margin-top:46px">Login with wallet</h1>
      <p class="auth-sub">Sign in with your wallet to save<br/>progress and claim your tokens.</p>
      <div class="auth-list">${rows}</div>
      <p class="auth-hint">NO WALLET? <a href="#/login" data-action="fallback">LOGIN WITH ONEFOOTBALL</a></p>
    </section>
  `;
}

function renderWelcome(session) {
  setTabbar(true);
  const addr = session.address || "0xA1b2...9F2d";
  const bal = session.balance ?? 0;
  main.innerHTML = `
    <section class="welcome">
      <h1>Welcome!</h1>
      <div class="avatar">
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <defs>
            <radialGradient id="skin" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#e5b48a"/><stop offset="1" stop-color="#a67444"/></radialGradient>
            <linearGradient id="jersey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8d8d8"/></linearGradient>
          </defs>
          <ellipse cx="110" cy="104" rx="62" ry="72" fill="url(#skin)"/>
          <path d="M40 210 C 60 170, 160 170, 180 210 Z" fill="url(#jersey)"/>
          <path d="M84 120 q 10 -14 24 0 M128 120 q 10 -14 24 0" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M75 104 q 20 -10 40 0 q 0 14 -20 14 q -20 0 -20 -14z" fill="#ff5ec7" opacity=".9"/>
          <path d="M118 104 q 20 -10 40 0 q 0 14 -20 14 q -20 0 -20 -14z" fill="#ff5ec7" opacity=".9"/>
          <path d="M85 150 q 25 14 50 0" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="addr">${addr}</div>
      <div class="ofc-chip"><span class="coin">C</span>${bal}</div>
      <div class="actions">
        <button class="btn primary" data-action="play">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 10v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="7" r="3" fill="currentColor"/></svg>
          Play
        </button>
        <button class="btn secondary" data-action="change-account">Change Account</button>
      </div>
      <p class="note">All your OFC accounts are connected.<br/>Your balance and rewards are protected and stored safely.</p>
    </section>
  `;
}

function renderHub(session) {
  setTabbar(true);
  const name = session.name || "Fan";
  const topRow = GAMES.slice(0, 6).map(tile).join("");
  const partnerRow = GAMES.slice(6).map(tile).join("");

  main.innerHTML = `
    <section class="hub">
      <div class="top">
        <div class="greeting">Hi <strong>${escapeHtml(name)}</strong> — welcome back.</div>
        <div class="balance">
          <span class="chip"><span class="dot"></span>${session.balance ?? 0} $OFC</span>
          <span class="chip" style="color:#c7cad1">${session.address || "Guest"}</span>
        </div>
      </div>

      <div class="section-title"><h2>OneFootball Play</h2><a href="#/hub">Find out more</a></div>
      <div class="tile-row">${topRow}</div>

      <div class="feature-card">
        <div class="art">
          <div class="confetti"></div>
          <div class="art-text">LET'S PLAY!</div>
        </div>
        <div class="bar">
          <div class="logo">7.</div>
          <div class="txt">
            <div class="title">Step Into the Games Hub</div>
            <div class="sub">Play. Win $OFC. Repeat.</div>
          </div>
          <div class="chev">›</div>
        </div>
      </div>

      <div class="section-title"><h2>Continue playing</h2></div>
      <div class="continue-row">
        <button class="continue-card" data-game="daily-quiz">
          <div class="thumb">42</div>
          <div class="txt">
            <div class="t">World Football Quiz</div>
            <div class="s">Brought to you by Nike</div>
          </div>
          <div class="chev" style="color:var(--muted)">›</div>
        </button>
      </div>

      <div class="section-title"><h2>Partners & integrations</h2></div>
      <div class="tile-row">${partnerRow}</div>
    </section>
  `;
}

function tile(g) {
  return `
    <button class="tile" data-game="${g.id}" aria-label="${g.name}">
      <div class="art ${g.art}"><span class="label">OFGH</span></div>
      <div class="meta">
        <div class="name">${g.name}</div>
        <div class="status ${g.status === 'Play again' ? 'again' : ''}">${g.status}</div>
      </div>
    </button>
  `;
}

function renderGame(id) {
  setTabbar(true);
  const g = GAMES.find(x => x.id === id);
  if (!g) return renderSoon("Not found", "That game doesn't exist yet.");
  main.innerHTML = `
    <section class="detail">
      <div class="cover ${g.art}">
        <span class="emoji">${g.emoji}</span>
      </div>
      <div class="info">
        <h1>${g.name}</h1>
        <div class="sub">${g.desc}</div>
        <div class="stats">
          <div class="stat"><div class="n">${Math.floor(Math.random()*40)+60}%</div><div class="l">Win rate</div></div>
          <div class="stat"><div class="n">${Math.floor(Math.random()*20)+5}</div><div class="l">Streak</div></div>
          <div class="stat"><div class="n">+${Math.floor(Math.random()*500)+100}</div><div class="l">$OFC today</div></div>
        </div>
        <button class="btn accent play-btn" data-action="play-game" data-game="${g.id}">Play now</button>
        <button class="btn secondary" data-action="back" style="margin-top:10px;">Back to Hub</button>
      </div>
    </section>
  `;
}

function renderSoon(title, body) {
  setTabbar(true);
  main.innerHTML = `
    <section class="soon">
      <div class="icon">
        <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="#d4ff2a" stroke-width="2"/><path d="M12 7v6l4 2" stroke="#d4ff2a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
      </div>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(body)}</p>
      <div style="height:18px"></div>
      <button class="btn secondary" style="max-width:280px" data-action="back">Back to Hub</button>
    </section>
  `;
}

function renderAbout() {
  setTabbar(true);
  main.innerHTML = `
    <section class="view">
      <h1>About OFGH</h1>
      <p class="lede">The OneFootball Games Hub is a new initiative designed to help with client acquisition, retention, and to build utility into the $OFC token.</p>

      <div class="section-title" style="padding-left:0;padding-right:0"><h2>Goals</h2></div>
      <ul style="color:#c7cad1;line-height:1.6;padding-left:18px">
        <li>Grow monthly active users toward the 100M target</li>
        <li>Open as many revenue streams as possible</li>
        <li>Sink $OFC supply via in-app utility to stabilise price</li>
      </ul>

      <div class="section-title" style="padding-left:0;padding-right:0"><h2>MVP scope</h2></div>
      <ul style="color:#c7cad1;line-height:1.6;padding-left:18px">
        <li>Hub webview inside the main OneFootball app</li>
        <li>User onboarding into the wider OF tech stack</li>
        <li>Football Telco marketing integration</li>
      </ul>

      <div class="section-title" style="padding-left:0;padding-right:0"><h2>Success metrics</h2></div>
      <ul style="color:#c7cad1;line-height:1.6;padding-left:18px">
        <li>Month-on-month MAU growth</li>
        <li>Forensic $OFC spend ledger</li>
        <li>ARPU per MAU</li>
      </ul>

      <div style="height:14px"></div>
      <button class="btn secondary" data-action="back">Back to Hub</button>
    </section>
  `;
}

// --- Utilities ---
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"
  }[c]));
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

// --- Global event delegation ---
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-action]");
  const t = e.target.closest("[data-route]");
  const g = e.target.closest("[data-game]");
  const login = e.target.closest("[data-login]");
  const wallet = e.target.closest("[data-wallet]");

  if (a) {
    const act = a.dataset.action;
    if (act === "login-of") { e.preventDefault(); navigate("login"); return; }
    if (act === "login-wallet") { e.preventDefault(); navigate("wallet"); return; }
    if (act === "guest") {
      e.preventDefault();
      saveSession({ name: "Guest", address: "Guest", balance: 0, guest: true });
      navigate("hub"); return;
    }
    if (act === "play") { e.preventDefault(); navigate("hub"); return; }
    if (act === "change-account") {
      e.preventDefault(); clearSession(); navigate(""); return;
    }
    if (act === "play-game") {
      const id = a.dataset.game;
      showToast("Launching " + (GAMES.find(x => x.id === id)?.name || "game") + "…");
      return;
    }
    if (act === "back") { e.preventDefault(); history.length > 1 ? history.back() : navigate("hub"); return; }
    if (act === "forgot") { e.preventDefault(); showToast("Password recovery (mock)"); return; }
    if (act === "fallback") { e.preventDefault(); navigate("login"); return; }
  }

  if (login) {
    e.preventDefault();
    const provider = login.dataset.login;
    saveSession({ name: "Jonathan", address: "0xJM01...OFGH", balance: 120, provider });
    showToast(`Signed in with ${provider}`);
    navigate("welcome"); return;
  }

  if (wallet) {
    e.preventDefault();
    const name = wallet.dataset.wallet;
    saveSession({ name: "OFGH Player", address: fakeWalletAddress(), balance: 0, provider: name });
    showToast(`Connected to ${name}`);
    navigate("welcome"); return;
  }

  if (g && !a && !login && !wallet) {
    e.preventDefault();
    navigate("game/" + g.dataset.game);
    return;
  }

  if (t) {
    e.preventDefault();
    navigate(t.dataset.route);
    return;
  }
});

// Side menu toggle
const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
let scrim;
function closeMenu() {
  sideMenu.classList.remove("open");
  sideMenu.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false");
  if (scrim) scrim.classList.remove("show");
}
function openMenu() {
  sideMenu.classList.add("open");
  sideMenu.setAttribute("aria-hidden", "false");
  menuBtn.setAttribute("aria-expanded", "true");
  if (!scrim) {
    scrim = document.createElement("div");
    scrim.className = "scrim";
    scrim.addEventListener("click", closeMenu);
    document.querySelector(".phone").appendChild(scrim);
  }
  scrim.classList.add("show");
}
menuBtn.addEventListener("click", () => {
  sideMenu.classList.contains("open") ? closeMenu() : openMenu();
});
document.getElementById("side-close").addEventListener("click", closeMenu);
document.getElementById("logout-btn").addEventListener("click", () => {
  clearSession();
  closeMenu();
  navigate("");
});
sideMenu.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-route]");
  if (b) { closeMenu(); navigate(b.dataset.route); }
});

// Hash change + first render
window.addEventListener("hashchange", render);
render();
