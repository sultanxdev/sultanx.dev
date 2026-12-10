import assert from 'node:assert/strict';
import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import { generateMetadata, pageMetadata } from '../config/Meta';

dns.setDefaultResultOrder('ipv4first');

const SITE_URL = (
  process.env.TEST_SITE_URL || 'https://sultanx.dev'
).replace(/\/$/, '');
const MAX_WHATSAPP_BYTES = 300 * 1024; // 300 KB safe limit for WhatsApp previews

const BOTS = [
  { name: 'Twitter/X', ua: 'Twitterbot/1.0' },
  { name: 'WhatsApp', ua: 'WhatsApp/2.23.20.0' },
  {
    name: 'LinkedIn',
    ua: 'LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)',
  },
  { name: 'Meta/Facebook', ua: 'facebookexternalhit/1.1' },
];

function extractMetaMap(headHtml: string): Record<string, string> {
  const tags: Record<string, string> = {};
  const metaRegex = /<meta\s+[^>]*>/gi;
  for (const match of headHtml.match(metaRegex) || []) {
    const keyMatch = match.match(/(?:name|property)=["']([^"']+)["']/i);
    const contentMatch = match.match(/content=["']([^"']*)["']/i);
    if (keyMatch && contentMatch) {
      tags[keyMatch[1].toLowerCase()] = contentMatch[1];
    }
  }
  return tags;
}

function getPngDimensions(buf: Buffer): { width: number; height: number } {
  // PNG signature + IHDR chunk starts at byte 16 (width: 4 bytes BE, height: 4 bytes BE)
  assert.equal(
    buf.subarray(0, 8).toString('hex'),
    '89504e470d0a1a0a',
    'Invalid PNG signature'
  );
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

async function testLocalConfig() {
  console.log('1. Checking local Meta.tsx config & public/ assets...');
  for (const route of Object.keys(pageMetadata)) {
    const meta = generateMetadata(route);
    assert.ok(meta.title, `${route}: missing title`);
    assert.ok(meta.description, `${route}: missing description`);
    assert.ok(meta.openGraph?.images?.length, `${route}: missing og:image`);
    assert.ok(meta.twitter?.card, `${route}: missing twitter:card`);
    assert.ok(meta.twitter?.images?.length, `${route}: missing twitter:image`);

    const ogImg = meta.openGraph.images[0];
    assert.ok(
      /^https?:\/\/.+\/meta\/twitter-card\.png$/.test(ogImg.url),
      `${route}: og:image must be an absolute URL ending in /meta/twitter-card.png (got ${ogImg.url})`
    );
  }

  const cardPath = path.join(process.cwd(), 'public/meta/twitter-card.png');
  assert.ok(fs.existsSync(cardPath), 'public/meta/twitter-card.png missing');
  const buf = fs.readFileSync(cardPath);
  const { width, height } = getPngDimensions(buf);
  assert.equal(width, 1200, `Expected width 1200, got ${width}`);
  assert.equal(height, 630, `Expected height 630, got ${height}`);
  assert.ok(
    buf.length <= MAX_WHATSAPP_BYTES,
    `twitter-card.png (${buf.length} bytes) exceeds ${MAX_WHATSAPP_BYTES} bytes`
  );
  console.log(
    `   PASS: ${Object.keys(pageMetadata).length} routes valid, twitter-card.png is ${width}x${height} (${buf.length} bytes)`
  );
}

async function testLiveSite() {
  console.log(`\n2. Checking live site (${SITE_URL}) as social crawlers...`);

  const robotsRes = await fetch(`${SITE_URL}/robots.txt`);
  assert.equal(robotsRes.status, 200, 'robots.txt did not return 200');
  const robotsTxt = await robotsRes.text();
  assert.match(robotsTxt, /Allow:\s*\//i, 'robots.txt must allow /');
  console.log('   PASS: robots.txt allows /');

  const requiredOg = [
    'og:title',
    'og:description',
    'og:type',
    'og:url',
    'og:image',
    'og:image:secure_url',
    'og:image:type',
    'og:image:width',
    'og:image:height',
  ];
  const requiredTwitter = [
    'twitter:card',
    'twitter:title',
    'twitter:description',
    'twitter:image',
    'twitter:site',
    'twitter:creator',
  ];

  for (const bot of BOTS) {
    const pageRes = await fetch(SITE_URL, {
      headers: { 'User-Agent': bot.ua },
      redirect: 'follow',
    });
    assert.equal(
      pageRes.status,
      200,
      `${bot.name}: page returned ${pageRes.status}`
    );
    const html = await pageRes.text();
    const head = html.split('</head>')[0] || html;
    const meta = extractMetaMap(head);

    for (const key of [...requiredOg, ...requiredTwitter]) {
      assert.ok(meta[key], `${bot.name}: missing <meta> "${key}" in <head>`);
    }

    const imgUrl = meta['og:image'];
    assert.equal(
      meta['twitter:image'],
      imgUrl,
      `${bot.name}: twitter:image does not match og:image`
    );

    const imgRes = await fetch(imgUrl, {
      headers: { 'User-Agent': bot.ua },
      redirect: 'manual',
    });
    assert.equal(
      imgRes.status,
      200,
      `${bot.name}: image ${imgUrl} returned ${imgRes.status} (must be direct 200 without redirect)`
    );
    const contentType = imgRes.headers.get('content-type') || '';
    assert.match(
      contentType,
      /^image\/(png|jpeg|jpg|webp)/i,
      `${bot.name}: unexpected image Content-Type "${contentType}"`
    );

    const imgBuf = Buffer.from(await imgRes.arrayBuffer());
    const dims = getPngDimensions(imgBuf);
    assert.ok(
      imgBuf.length <= MAX_WHATSAPP_BYTES,
      `${bot.name}: live image is ${imgBuf.length} bytes (exceeds ${MAX_WHATSAPP_BYTES} bytes)`
    );

    console.log(
      `   PASS [${bot.name}]: 200 OK, card=${meta['twitter:card']}, image=${dims.width}x${dims.height} (${imgBuf.length} bytes)`
    );
  }
}

async function main() {
  await testLocalConfig();
  await testLiveSite();
  console.log('\nAll social card checks passed.');
}

main().catch((err) => {
  console.error('\nFAILED:', err instanceof Error ? err.message : err);
  process.exit(1);
});
