import type { Env } from "./index";

// Cloudflare Web Analytics (RUM) identifiers for somaaddakula.com — not
// secret, just account/site identifiers. Reading the data still requires
// env.CF_ANALYTICS_TOKEN (a scoped "Account Analytics: Read" API token).
const ACCOUNT_TAG = "e2bcd073b85a26789ccc60e7c0059c24";
const SITE_TAG = "eb503e8b54a24474ab08af1d8879dd86";

// SHA-256 of "somashekhar" (lowercased, trimmed). The /admin/soma page hashes
// whatever is typed in the browser before sending it, so the plaintext never
// leaves the client — this is just the one value a correct guess hashes to.
const NAME_HASH = "20642d8ac5dc7ca99424e978e15f9ed872766ca073ab969c540afe438148f423";

export async function isNameHashAuthed(request: Request): Promise<boolean> {
  const hash = request.headers.get("X-Name-Hash");
  return hash === NAME_HASH;
}

export type VisitsData = {
  last24h: number;
  last7d: number;
  last30d: number;
  daily: { date: string; count: number }[];
  topPaths: { path: string; count: number }[];
  topReferrers: { host: string; count: number }[];
  devices: { type: string; count: number }[];
};

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export async function fetchWebAnalytics(env: Env): Promise<VisitsData> {
  if (!env.CF_ANALYTICS_TOKEN) {
    throw new Error("Web Analytics isn't configured yet (missing CF_ANALYTICS_TOKEN).");
  }

  const today = new Date();
  const start30 = new Date(today);
  start30.setUTCDate(start30.getUTCDate() - 29);
  const start7 = new Date(today);
  start7.setUTCDate(start7.getUTCDate() - 6);

  const query = `
    query ($accountTag: String!, $siteTag: String!, $date30: Date!, $date7: Date!, $dateNow: Date!) {
      viewer {
        accounts(filter: { accountTag: $accountTag }) {
          byDate: rumPageloadEventsAdaptiveGroups(
            limit: 31
            filter: { siteTag: $siteTag, date_geq: $date30, date_leq: $dateNow }
            orderBy: [date_ASC]
          ) {
            count
            dimensions { date }
          }
          byPath: rumPageloadEventsAdaptiveGroups(
            limit: 10
            filter: { siteTag: $siteTag, date_geq: $date7, date_leq: $dateNow }
            orderBy: [count_DESC]
          ) {
            count
            dimensions { requestPath }
          }
          byReferrer: rumPageloadEventsAdaptiveGroups(
            limit: 10
            filter: { siteTag: $siteTag, date_geq: $date7, date_leq: $dateNow, refererHost_neq: "" }
            orderBy: [count_DESC]
          ) {
            count
            dimensions { refererHost }
          }
          byDevice: rumPageloadEventsAdaptiveGroups(
            limit: 10
            filter: { siteTag: $siteTag, date_geq: $date7, date_leq: $dateNow }
            orderBy: [count_DESC]
          ) {
            count
            dimensions { deviceType }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.CF_ANALYTICS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: {
        accountTag: ACCOUNT_TAG,
        siteTag: SITE_TAG,
        date30: isoDate(start30),
        date7: isoDate(start7),
        dateNow: isoDate(today),
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Cloudflare Analytics API error (${res.status}).`);
  }

  const data = (await res.json()) as {
    errors?: { message: string }[];
    data?: {
      viewer: {
        accounts: {
          byDate: { count: number; dimensions: { date: string } }[];
          byPath: { count: number; dimensions: { requestPath: string } }[];
          byReferrer: { count: number; dimensions: { refererHost: string } }[];
          byDevice: { count: number; dimensions: { deviceType: string } }[];
        }[];
      };
    };
  };

  if (data.errors?.length) {
    throw new Error(data.errors[0].message);
  }
  const account = data.data?.viewer.accounts[0];
  if (!account) {
    return { last24h: 0, last7d: 0, last30d: 0, daily: [], topPaths: [], topReferrers: [], devices: [] };
  }

  const daily = account.byDate.map((d) => ({ date: d.dimensions.date, count: d.count }));
  const last30d = daily.reduce((sum, d) => sum + d.count, 0);
  const last7d = daily.slice(-7).reduce((sum, d) => sum + d.count, 0);
  const last24h = daily.length > 0 ? daily[daily.length - 1].count : 0;

  return {
    last24h,
    last7d,
    last30d,
    daily,
    topPaths: account.byPath.map((p) => ({ path: p.dimensions.requestPath || "/", count: p.count })),
    topReferrers: account.byReferrer.map((r) => ({ host: r.dimensions.refererHost, count: r.count })),
    devices: account.byDevice.map((d) => ({ type: d.dimensions.deviceType || "unknown", count: d.count })),
  };
}

export function renderVisitsPage(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Site Visits — Dashboard</title>
<style>
  :root { color-scheme: dark; }
  body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #e2e8f0; margin: 0; padding: 24px; }
  .wrap { max-width: 760px; margin: 0 auto; }
  h1 { font-size: 20px; margin-bottom: 4px; }
  .sub { color: #94a3b8; font-size: 13px; margin-bottom: 24px; }
  .card { background: #1e293b; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; }
  .stats-row { display: flex; gap: 16px; flex-wrap: wrap; }
  .stat { flex: 1; min-width: 140px; }
  .stat .num { font-size: 28px; font-weight: 700; }
  .stat .label { color: #94a3b8; font-size: 12px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #334155; }
  th { color: #94a3b8; font-weight: 500; }
  .bar-row { display: flex; align-items: center; gap: 8px; padding: 3px 0; }
  .bar-row .date { width: 90px; color: #94a3b8; font-size: 11px; flex: none; }
  .bar-row .bar { background: #4f46e5; height: 10px; border-radius: 3px; }
  .bar-row .count { width: 32px; text-align: right; font-size: 11px; color: #94a3b8; flex: none; }
  input[type=password] { padding: 8px 10px; border-radius: 8px; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; width: 220px; }
  button { padding: 8px 16px; border-radius: 8px; border: none; background: #4f46e5; color: white; font-weight: 600; cursor: pointer; }
  .error { color: #f87171; font-size: 13px; margin-top: 8px; }
  #loading { display: none; color: #94a3b8; }
</style>
</head>
<body>
<div class="wrap">
  <h1>Site Visits</h1>
  <p class="sub">Cloudflare Web Analytics — cookieless, for your eyes only.</p>

  <div id="gate" class="card">
    <input id="key" type="password" placeholder="Name or admin key" />
    <button onclick="load()">Load</button>
    <div id="loading">Loading…</div>
    <div id="error" class="error"></div>
  </div>

  <div id="dashboard" style="display:none">
    <div class="card stats-row">
      <div class="stat"><div class="num" id="last24h">—</div><div class="label">Visits today</div></div>
      <div class="stat"><div class="num" id="last7d">—</div><div class="label">Last 7 days</div></div>
      <div class="stat"><div class="num" id="last30d">—</div><div class="label">Last 30 days</div></div>
    </div>

    <div class="card">
      <h3 style="margin-top:0">Daily visits (last 30 days)</h3>
      <div id="dailyChart"></div>
    </div>

    <div class="card">
      <h3 style="margin-top:0">Top pages (last 7 days)</h3>
      <table id="pathsTable"><thead><tr><th>Path</th><th>Visits</th></tr></thead><tbody></tbody></table>
    </div>

    <div class="card">
      <h3 style="margin-top:0">Top referrers (last 7 days)</h3>
      <table id="refTable"><thead><tr><th>Source</th><th>Visits</th></tr></thead><tbody></tbody></table>
    </div>

    <div class="card">
      <h3 style="margin-top:0">Devices (last 7 days)</h3>
      <table id="deviceTable"><thead><tr><th>Type</th><th>Visits</th></tr></thead><tbody></tbody></table>
    </div>
  </div>
</div>

<script>
async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function load() {
  const key = document.getElementById('key').value;
  const nameHash = await sha256Hex(key.trim().toLowerCase());
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  error.textContent = '';
  loading.style.display = 'block';
  try {
    const res = await fetch('/visits', { headers: { 'X-Admin-Key': key, 'X-Name-Hash': nameHash } });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error || ('HTTP ' + res.status));
    }
    const data = await res.json();
    localStorage.setItem('soma_admin_key', key);
    render(data);
  } catch (e) {
    error.textContent = e.message || 'Failed to load.';
  } finally {
    loading.style.display = 'none';
  }
}

function render(data) {
  document.getElementById('gate').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
  document.getElementById('last24h').textContent = data.last24h;
  document.getElementById('last7d').textContent = data.last7d;
  document.getElementById('last30d').textContent = data.last30d;

  const maxDaily = Math.max(1, ...data.daily.map(d => d.count));
  document.getElementById('dailyChart').innerHTML = data.daily.map(d => \`
    <div class="bar-row">
      <div class="date">\${d.date.slice(5)}</div>
      <div class="bar" style="width:\${Math.max(2, Math.round((d.count / maxDaily) * 100))}%"></div>
      <div class="count">\${d.count}</div>
    </div>
  \`).join('') || '<p style="color:#64748b">No data yet.</p>';

  document.querySelector('#pathsTable tbody').innerHTML = data.topPaths.map(p => \`
    <tr><td>\${escapeHtml(p.path)}</td><td>\${p.count}</td></tr>
  \`).join('') || '<tr><td colspan="2">No data yet.</td></tr>';

  document.querySelector('#refTable tbody').innerHTML = data.topReferrers.map(r => \`
    <tr><td>\${escapeHtml(r.host)}</td><td>\${r.count}</td></tr>
  \`).join('') || '<tr><td colspan="2">Mostly direct/no referrer.</td></tr>';

  document.querySelector('#deviceTable tbody').innerHTML = data.devices.map(d => \`
    <tr><td>\${escapeHtml(d.type)}</td><td>\${d.count}</td></tr>
  \`).join('') || '<tr><td colspan="2">No data yet.</td></tr>';
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

const saved = localStorage.getItem('soma_admin_key');
if (saved) {
  document.getElementById('key').value = saved;
  load();
}
</script>
</body>
</html>`;
}
