/**
 * Ping IndexNow after every real content publish or edit.
 * Shares one notification with Bing, Yandex, Naver, Seznam.cz, and Yep.
 *
 * Usage:
 *   SITE_HOST=example.com INDEXNOW_KEY=your-real-key node scripts/ping-indexnow.mjs
 */

const host = process.env.SITE_HOST || '[YOUR-DOMAIN.COM]';
const key = process.env.INDEXNOW_KEY || '[INDEXNOW-KEY]';
const keyLocation = `https://${host}/${key}.txt`;
const urlList = [`https://${host}/`];

if (host.includes('[') || key.includes('[')) {
  console.error(
    'Replace [YOUR-DOMAIN.COM] and [INDEXNOW-KEY] (or pass SITE_HOST and INDEXNOW_KEY env vars) before pinging IndexNow.'
  );
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation,
  urlList,
};

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
} catch (err) {
  console.error('IndexNow ping failed:', err);
  process.exit(1);
}
