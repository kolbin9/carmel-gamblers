// Instant Web Push + 5-Min Live Sync Edge Function for "המהמרים מהכרמל"
// Zero external dependencies — pure Web Crypto (RFC 8291 aes128gcm + RFC 8292 VAPID ES256).

const SB_URL = 'https://qgkaubsktblamumyjjbw.supabase.co/rest/v1';
const SB_KEY = 'sb_publishable_2noPRUZUlfqX46XIqll8aA_HKIXdoO1';
const VAPID_PUBLIC_KEY = 'BP591DWTow9tpHFBhAwpvHITHu5wxZ7OijgB1qpO6g5H4C68K54HLMUm16Xgj3BzamSmyC1EN_ekK7iZ_ZXnLG8';
const VAPID_SUBJECT = 'mailto:carmel-gamblers@kolbin9.github.io';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
};

const TEAM_NAMES: Record<string, string> = {
  mta: 'מכבי ת״א', hta: 'הפועל ת״א', hbs: 'הפועל ב״ש', beitar: 'בית״ר ירושלים',
  mhaifa: 'מכבי חיפה', hhaifa: 'הפועל חיפה', netanya: 'מכבי נתניה', sakhnin: 'בני סכנין',
  hjlm: 'הפועל ירושלים', ks: 'קריית שמונה', tiberias: 'עירוני טבריה',
  hpt: 'הפועל פ״ת', mpt: 'מכבי פ״ת', hrg: 'הפועל ר״ג',
};

const NAME_TO_TEAM_ID: Record<string, string> = {
  'בית"ר ירושלים': 'beitar',
  'בני סכנין': 'sakhnin',
  'הפועל באר שבע': 'hbs',
  'הפועל חיפה': 'hhaifa',
  'הפועל ירושלים': 'hjlm',
  'הפועל פתח תקוה': 'hpt',
  'הפועל פתח תקווה': 'hpt',
  'הפועל רמת גן': 'hrg',
  'הפועל תל אביב': 'hta',
  'מכבי חיפה': 'mhaifa',
  'מכבי נתניה': 'netanya',
  'מכבי פתח תקוה': 'mpt',
  'מכבי פתח תקווה': 'mpt',
  'מכבי תל אביב': 'mta',
  'עירוני טבריה': 'tiberias',
  'עירוני קרית שמונה': 'ks',
  'עירוני קריית שמונה': 'ks',
};

const FIXTURES = [
  { id: 'r15_hjlm_hpt', round: 15, home: 'hjlm', away: 'hpt', kickoffISO: '2026-12-18T14:00:00+02:00', tbdTime: false },
  { id: 'r15_hta_hhaifa', round: 15, home: 'hta', away: 'hhaifa', kickoffISO: '2026-12-19T15:00:00+02:00', tbdTime: false },
  { id: 'r15_tiberias_ks', round: 15, home: 'tiberias', away: 'ks', kickoffISO: '2026-12-19T18:00:00+02:00', tbdTime: false },
  { id: 'r15_mpt_sakhnin', round: 15, home: 'mpt', away: 'sakhnin', kickoffISO: '2026-12-19T18:00:00+02:00', tbdTime: false },
  { id: 'r15_netanya_beitar', round: 15, home: 'netanya', away: 'beitar', kickoffISO: '2026-12-19T19:30:00+02:00', tbdTime: false },
  { id: 'r15_hbs_hrg', round: 15, home: 'hbs', away: 'hrg', kickoffISO: '2026-12-20T20:15:00+02:00', tbdTime: false },
  { id: 'r15_mhaifa_mta', round: 15, home: 'mhaifa', away: 'mta', kickoffISO: '2026-12-21T20:30:00+02:00', tbdTime: false },
  { id: 'r16_ks_hjlm', round: 16, home: 'ks', away: 'hjlm', kickoffISO: '2026-12-29T19:30:00+02:00', tbdTime: false },
  { id: 'r16_tiberias_mpt', round: 16, home: 'tiberias', away: 'mpt', kickoffISO: '2026-12-29T19:30:00+02:00', tbdTime: false },
  { id: 'r16_hpt_mhaifa', round: 16, home: 'hpt', away: 'mhaifa', kickoffISO: '2026-12-29T19:45:00+02:00', tbdTime: false },
  { id: 'r16_beitar_sakhnin', round: 16, home: 'beitar', away: 'sakhnin', kickoffISO: '2026-12-29T20:00:00+02:00', tbdTime: false },
  { id: 'r16_hhaifa_netanya', round: 16, home: 'hhaifa', away: 'netanya', kickoffISO: '2026-12-30T19:45:00+02:00', tbdTime: false },
  { id: 'r16_hrg_hta', round: 16, home: 'hrg', away: 'hta', kickoffISO: '2026-12-30T20:00:00+02:00', tbdTime: false },
  { id: 'r16_mta_hbs', round: 16, home: 'mta', away: 'hbs', kickoffISO: '2026-12-30T20:30:00+02:00', tbdTime: false },
  { id: 'r17_mhaifa_ks', round: 17, home: 'mhaifa', away: 'ks', kickoffISO: '2027-01-02T15:00:00+02:00', tbdTime: false },
  { id: 'r17_netanya_hrg', round: 17, home: 'netanya', away: 'hrg', kickoffISO: '2027-01-02T17:30:00+02:00', tbdTime: false },
  { id: 'r17_hjlm_tiberias', round: 17, home: 'hjlm', away: 'tiberias', kickoffISO: '2027-01-02T18:00:00+02:00', tbdTime: false },
  { id: 'r17_sakhnin_hhaifa', round: 17, home: 'sakhnin', away: 'hhaifa', kickoffISO: '2027-01-02T18:00:00+02:00', tbdTime: false },
  { id: 'r17_mpt_beitar', round: 17, home: 'mpt', away: 'beitar', kickoffISO: '2027-01-02T19:30:00+02:00', tbdTime: false },
  { id: 'r17_hbs_hpt', round: 17, home: 'hbs', away: 'hpt', kickoffISO: '2027-01-03T20:15:00+02:00', tbdTime: false },
  { id: 'r17_hta_mta', round: 17, home: 'hta', away: 'mta', kickoffISO: '2027-01-04T20:30:00+02:00', tbdTime: false },
  { id: 'r18_hhaifa_beitar', round: 18, home: 'hhaifa', away: 'beitar', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r18_hrg_sakhnin', round: 18, home: 'hrg', away: 'sakhnin', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r18_mta_netanya', round: 18, home: 'mta', away: 'netanya', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r18_hpt_hta', round: 18, home: 'hpt', away: 'hta', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r18_ks_hbs', round: 18, home: 'ks', away: 'hbs', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r18_tiberias_mhaifa', round: 18, home: 'tiberias', away: 'mhaifa', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r18_hjlm_mpt', round: 18, home: 'hjlm', away: 'mpt', kickoffISO: '2027-01-09T19:00:00+02:00', tbdTime: true },
  { id: 'r19_mhaifa_hjlm', round: 19, home: 'mhaifa', away: 'hjlm', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r19_hbs_tiberias', round: 19, home: 'hbs', away: 'tiberias', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r19_hta_ks', round: 19, home: 'hta', away: 'ks', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r19_netanya_hpt', round: 19, home: 'netanya', away: 'hpt', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r19_sakhnin_mta', round: 19, home: 'sakhnin', away: 'mta', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r19_beitar_hrg', round: 19, home: 'beitar', away: 'hrg', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r19_mpt_hhaifa', round: 19, home: 'mpt', away: 'hhaifa', kickoffISO: '2027-01-16T19:00:00+02:00', tbdTime: true },
  { id: 'r20_hrg_hhaifa', round: 20, home: 'hrg', away: 'hhaifa', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r20_mta_beitar', round: 20, home: 'mta', away: 'beitar', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r20_hpt_sakhnin', round: 20, home: 'hpt', away: 'sakhnin', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r20_ks_netanya', round: 20, home: 'ks', away: 'netanya', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r20_tiberias_hta', round: 20, home: 'tiberias', away: 'hta', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r20_hjlm_hbs', round: 20, home: 'hjlm', away: 'hbs', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r20_mhaifa_mpt', round: 20, home: 'mhaifa', away: 'mpt', kickoffISO: '2027-01-23T19:00:00+02:00', tbdTime: true },
  { id: 'r21_hbs_mhaifa', round: 21, home: 'hbs', away: 'mhaifa', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r21_hta_hjlm', round: 21, home: 'hta', away: 'hjlm', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r21_netanya_tiberias', round: 21, home: 'netanya', away: 'tiberias', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r21_sakhnin_ks', round: 21, home: 'sakhnin', away: 'ks', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r21_beitar_hpt', round: 21, home: 'beitar', away: 'hpt', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r21_hhaifa_mta', round: 21, home: 'hhaifa', away: 'mta', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r21_mpt_hrg', round: 21, home: 'mpt', away: 'hrg', kickoffISO: '2027-01-30T19:00:00+02:00', tbdTime: true },
  { id: 'r22_mta_hrg', round: 22, home: 'mta', away: 'hrg', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r22_hpt_hhaifa', round: 22, home: 'hpt', away: 'hhaifa', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r22_ks_beitar', round: 22, home: 'ks', away: 'beitar', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r22_tiberias_sakhnin', round: 22, home: 'tiberias', away: 'sakhnin', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r22_hjlm_netanya', round: 22, home: 'hjlm', away: 'netanya', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r22_mhaifa_hta', round: 22, home: 'mhaifa', away: 'hta', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r22_hbs_mpt', round: 22, home: 'hbs', away: 'mpt', kickoffISO: '2027-02-06T19:00:00+02:00', tbdTime: true },
  { id: 'r23_hta_hbs', round: 23, home: 'hta', away: 'hbs', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r23_netanya_mhaifa', round: 23, home: 'netanya', away: 'mhaifa', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r23_sakhnin_hjlm', round: 23, home: 'sakhnin', away: 'hjlm', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r23_beitar_tiberias', round: 23, home: 'beitar', away: 'tiberias', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r23_hhaifa_ks', round: 23, home: 'hhaifa', away: 'ks', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r23_hrg_hpt', round: 23, home: 'hrg', away: 'hpt', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r23_mpt_mta', round: 23, home: 'mpt', away: 'mta', kickoffISO: '2027-02-13T19:00:00+02:00', tbdTime: true },
  { id: 'r24_hpt_mta', round: 24, home: 'hpt', away: 'mta', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r24_ks_hrg', round: 24, home: 'ks', away: 'hrg', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r24_tiberias_hhaifa', round: 24, home: 'tiberias', away: 'hhaifa', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r24_hjlm_beitar', round: 24, home: 'hjlm', away: 'beitar', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r24_mhaifa_sakhnin', round: 24, home: 'mhaifa', away: 'sakhnin', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r24_hbs_netanya', round: 24, home: 'hbs', away: 'netanya', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r24_hta_mpt', round: 24, home: 'hta', away: 'mpt', kickoffISO: '2027-02-20T19:00:00+02:00', tbdTime: true },
  { id: 'r25_netanya_hta', round: 25, home: 'netanya', away: 'hta', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r25_sakhnin_hbs', round: 25, home: 'sakhnin', away: 'hbs', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r25_beitar_mhaifa', round: 25, home: 'beitar', away: 'mhaifa', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r25_hhaifa_hjlm', round: 25, home: 'hhaifa', away: 'hjlm', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r25_hrg_tiberias', round: 25, home: 'hrg', away: 'tiberias', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r25_mta_ks', round: 25, home: 'mta', away: 'ks', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r25_hpt_mpt', round: 25, home: 'hpt', away: 'mpt', kickoffISO: '2027-02-27T19:00:00+02:00', tbdTime: true },
  { id: 'r26_ks_hpt', round: 26, home: 'ks', away: 'hpt', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
  { id: 'r26_tiberias_mta', round: 26, home: 'tiberias', away: 'mta', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
  { id: 'r26_hjlm_hrg', round: 26, home: 'hjlm', away: 'hrg', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
  { id: 'r26_mhaifa_hhaifa', round: 26, home: 'mhaifa', away: 'hhaifa', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
  { id: 'r26_hbs_beitar', round: 26, home: 'hbs', away: 'beitar', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
  { id: 'r26_hta_sakhnin', round: 26, home: 'hta', away: 'sakhnin', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
  { id: 'r26_mpt_netanya', round: 26, home: 'mpt', away: 'netanya', kickoffISO: '2027-03-06T19:00:00+02:00', tbdTime: true },
];

// --- Pure Web Crypto Web Push (RFC 8291 aes128gcm + RFC 8292 VAPID ES256) ---
function b64uToBytes(str: string): Uint8Array {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToB64u(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function concatBytes(...arrs: Uint8Array[]): Uint8Array {
  const total = arrs.reduce((s, a) => s + a.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const a of arrs) {
    out.set(a, off);
    off += a.length;
  }
  return out;
}

async function hmacSha256(keyBytes: Uint8Array, dataBytes: Uint8Array): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, dataBytes));
}

async function hkdfExtractAndExpand(salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, length: number): Promise<Uint8Array> {
  const prk = await hmacSha256(salt, ikm);
  const t1 = await hmacSha256(prk, concatBytes(info, new Uint8Array([1])));
  return t1.slice(0, length);
}

async function encryptWebPushPayload(plaintextStr: string, p256dhB64u: string, authB64u: string): Promise<Uint8Array> {
  const te = new TextEncoder();
  const uaPublicBytes = b64uToBytes(p256dhB64u);
  const authSecret = b64uToBytes(authB64u);

  const asKeyPair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPublicBytes = new Uint8Array(await crypto.subtle.exportKey('raw', asKeyPair.publicKey));
  const uaPublicKey = await crypto.subtle.importKey('raw', uaPublicBytes, { name: 'ECDH', namedCurve: 'P-256' }, false, []);

  const ecdhSecret = new Uint8Array(
    await crypto.subtle.deriveBits({ name: 'ECDH', public: uaPublicKey }, asKeyPair.privateKey, 256),
  );

  const keyInfo = concatBytes(te.encode('WebPush: info\0'), uaPublicBytes, asPublicBytes);
  const ikm = await hkdfExtractAndExpand(authSecret, ecdhSecret, keyInfo, 32);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdfExtractAndExpand(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdfExtractAndExpand(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);

  const padded = concatBytes(te.encode(plaintextStr), new Uint8Array([2]));
  const aesKey = await crypto.subtle.importKey('raw', cek, { name: 'AES-GCM' }, false, ['encrypt']);
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, padded));

  const header = new Uint8Array(16 + 4 + 1 + asPublicBytes.length);
  header.set(salt, 0);
  new DataView(header.buffer).setUint32(16, 4096, false);
  header[20] = asPublicBytes.length;
  header.set(asPublicBytes, 21);

  return concatBytes(header, ciphertext);
}

async function createVapidAuthorization(endpoint: string, privB64u: string): Promise<string> {
  const te = new TextEncoder();
  const origin = new URL(endpoint).origin;
  const pubBytes = b64uToBytes(VAPID_PUBLIC_KEY);
  const x = bytesToB64u(pubBytes.slice(1, 33));
  const y = bytesToB64u(pubBytes.slice(33, 65));

  const privKey = await crypto.subtle.importKey(
    'jwk',
    { kty: 'EC', crv: 'P-256', x, y, d: privB64u, ext: false },
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign'],
  );

  const headerB64 = bytesToB64u(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const payloadB64 = bytesToB64u(te.encode(JSON.stringify({ aud: origin, exp, sub: VAPID_SUBJECT })));
  const unsigned = `${headerB64}.${payloadB64}`;

  const sig = new Uint8Array(
    await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, privKey, te.encode(unsigned)),
  );
  return `vapid t=${unsigned}.${bytesToB64u(sig)}, k=${VAPID_PUBLIC_KEY}`;
}

async function sendWebPush(sub: any, payloadObj: Record<string, unknown>, vapidPrivKey: string): Promise<{ ok: boolean; status: number }> {
  const body = await encryptWebPushPayload(JSON.stringify(payloadObj), sub.keys.p256dh, sub.keys.auth);
  const authorization = await createVapidAuthorization(sub.endpoint, vapidPrivKey);
  const res = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      Authorization: authorization,
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: '86400',
      Urgency: 'high',
    },
    body,
  });
  return { ok: res.ok, status: res.status };
}

// --- Supabase REST helpers ---
const sbHeaders = {
  apikey: SB_KEY,
  Authorization: `Bearer ${SB_KEY}`,
  'Content-Type': 'application/json',
};

async function sbGet(path: string) {
  const res = await fetch(`${SB_URL}/${path}`, { headers: sbHeaders });
  if (!res.ok) throw new Error(`Supabase GET ${path} failed: ${res.status}`);
  return res.json();
}

async function sbUpsert(table: string, payload: unknown) {
  const res = await fetch(`${SB_URL}/${table}`, {
    method: 'POST',
    headers: { ...sbHeaders, Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) console.warn(`Supabase upsert ${table} failed: ${res.status}`);
}

async function sbPatch(path: string, payload: unknown) {
  const res = await fetch(`${SB_URL}/${path}`, {
    method: 'PATCH',
    headers: sbHeaders,
    body: JSON.stringify(payload),
  });
  if (!res.ok) console.warn(`Supabase patch ${path} failed: ${res.status}`);
}

function isIsraelQuietHours(now: Date): boolean {
  const hourStr = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hour: '2-digit', hour12: false }).format(now);
  const h = parseInt(hourStr, 10);
  return h >= 23 || h < 8;
}

function formatHebrewKickoffLabel(isoStr: string): string | null {
  try {
    const d = new Date(isoStr);
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('he-IL', {
        timeZone: 'Asia/Jerusalem',
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(d).map((p) => [p.type, p.value]),
    );
    const wd = parts.weekday === 'שבת' ? 'שבת' : `יום ${parts.weekday.replace('יום ', '')}`;
    return `${wd}, ${parts.day}.${parts.month} · ${parts.hour}:${parts.minute}`;
  } catch {
    return null;
  }
}

function seededInt(seedStr: string, lo: number, hi: number): number {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return lo + (Math.abs(h) % (hi - lo + 1));
}

function scorePred(pred: any, home: number, away: number, round: number) {
  if (!pred) return null;
  const playoff = Number(round) >= 27;
  if (pred.home_score === home && pred.away_score === away) return { type: 'exact', pts: playoff ? 5 : 3 };
  const pd = pred.home_score - pred.away_score;
  const rd = home - away;
  if ((pd > 0 && rd > 0) || (pd < 0 && rd < 0) || (pd === 0 && rd === 0)) return { type: 'dir', pts: playoff ? 2 : 1 };
  return { type: 'miss', pts: 0 };
}

async function syncWinnerOddsAndLiveScores(players: any[], predMap: any, existingOverrides: any, existingOdds: any) {
  const headers365 = { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' };
  const mergedOdds = { ...(existingOdds || {}) };
  let oddsChanged = false;
  let scoreUpdates = 0;

  const fixtureByKey: Record<string, any> = {};
  for (const f of FIXTURES) fixtureByKey[`${f.round}_${f.home}_${f.away}`] = f;

  const urls = [
    'https://webws.365scores.com/web/games/fixtures/?appTypeId=5&langId=2&timezoneName=Asia/Jerusalem&userCountryId=6&competitions=42&showOdds=true',
    'https://webws.365scores.com/web/games/current/?appTypeId=5&langId=2&timezoneName=Asia/Jerusalem&userCountryId=6&competitions=42&showOdds=true',
  ];

  const seenGames = new Map<number, any>();
  for (const u of urls) {
    try {
      const res = await fetch(u, { headers: headers365 });
      if (!res.ok) continue;
      const data = await res.json();
      for (const g of data.games || []) seenGames.set(g.id, g);
    } catch (e) {
      console.warn('365Scores fetch err:', (e as Error).message);
    }
  }

  for (const g of seenGames.values()) {
    const hId = NAME_TO_TEAM_ID[g.homeCompetitor?.name];
    const aId = NAME_TO_TEAM_ID[g.awayCompetitor?.name];
    const rnd = Number(g.roundNum);
    if (!hId || !aId || !rnd) continue;
    const fix = fixtureByKey[`${rnd}_${hId}_${aId}`];
    if (!fix) continue;

    if (g.odds && Array.isArray(g.odds.options)) {
      const opts: Record<string, number> = {};
      for (const o of g.odds.options) {
        const val = Number(o.rate?.decimal);
        if (val > 1) opts[o.name] = Math.round(val * 100) / 100;
      }
      if (opts['1'] && opts['X'] && opts['2']) {
        const prev = mergedOdds[fix.id];
        if (!prev || prev.h !== opts['1'] || prev.x !== opts['X'] || prev.a !== opts['2']) {
          mergedOdds[fix.id] = { h: opts['1'], x: opts['X'], a: opts['2'] };
          oddsChanged = true;
        }
      }
    }

    const sg = Number(g.statusGroup);
    const prevOv = existingOverrides[fix.id] || {};
    const kickoffIso = g.startTime || null;
    const koMs = (kickoffIso || prevOv.kickoff_iso || fix.kickoffISO) ? new Date(kickoffIso || prevOv.kickoff_iso || fix.kickoffISO).getTime() : 0;
    const stTxt = `${g.statusText || ''} ${g.shortStatusText || ''}`;
    const isSuspended = /מושהה|הופסק|עצור|suspend|interrupt|delay/i.test(stTxt);
    const isPostponed = /נדחה|בוטל|postpon|cancel|abandon/i.test(stTxt);
    const hasFinishedLabel = /הסתיים|סיום|הארכה|פנדלים|final|\bft\b|\baet\b|\bpen\b/i.test(stTxt);
    const validScores = g.homeCompetitor?.score >= 0 && g.awayCompetitor?.score >= 0;
    const canBeFinished = sg === 4 && validScores && !isSuspended && !isPostponed && hasFinishedLabel && (koMs === 0 || (Date.now() - koMs >= 90 * 60 * 1000));
    const desiredStatus = isPostponed
      ? 'postponed'
      : (sg === 3 || (sg === 4 && isSuspended && validScores))
        ? 'live'
        : canBeFinished
          ? 'finished'
          : 'upcoming';
    const hScore = (desiredStatus === 'live' || desiredStatus === 'finished') && g.homeCompetitor?.score >= 0 ? Math.round(g.homeCompetitor.score) : null;
    const aScore = (desiredStatus === 'live' || desiredStatus === 'finished') && g.awayCompetitor?.score >= 0 ? Math.round(g.awayCompetitor.score) : null;
    const minute = desiredStatus === 'live'
      ? (isSuspended ? 'מושהה' : (g.gameTimeDisplay || g.statusText || 'חי'))
      : (desiredStatus === 'postponed' ? 'נדחה' : null);

    const currentKickoff = prevOv.kickoff_iso || fix.kickoffISO;
    const kickoffChanged = Boolean(kickoffIso && kickoffIso !== currentKickoff);
    const dateLabel = kickoffIso && (fix.tbdTime || kickoffChanged || prevOv.status === 'postponed') ? formatHebrewKickoffLabel(kickoffIso) : null;
    const rescheduledBackToUpcoming = prevOv.status === 'postponed' && desiredStatus === 'upcoming' && sg === 2;

    const needsOvUpdate =
      (desiredStatus !== 'upcoming' &&
        (prevOv.status !== desiredStatus ||
          prevOv.home_score !== hScore ||
          prevOv.away_score !== aScore ||
          prevOv.minute !== minute)) ||
      rescheduledBackToUpcoming ||
      (desiredStatus === 'upcoming' && kickoffChanged);

    if (needsOvUpdate) {
      if ((desiredStatus === 'live' || desiredStatus === 'finished') && prevOv.status !== 'live' && prevOv.status !== 'finished') {
        for (const p of players) {
          if (predMap[fix.id] && predMap[fix.id][p.id]) continue;
          const cfg = p.auto_guess || { mode: 'random', min: 0, max: 3, fixedHome: 1, fixedAway: 1 };
          let homeP: number | null = null;
          let awayP: number | null = null;
          if (cfg.mode === 'random') {
            const lo = Math.min(Number(cfg.min) || 0, Number(cfg.max) || 3);
            const hi = Math.max(Number(cfg.min) || 0, Number(cfg.max) || 3);
            homeP = seededInt(`${fix.id}_${p.id}_H`, lo, hi);
            awayP = seededInt(`${fix.id}_${p.id}_A`, lo, hi);
          } else if (cfg.mode === 'fixed') {
            homeP = Number(cfg.fixedHome) || 0;
            awayP = Number(cfg.fixedAway) || 0;
          }
          if (homeP !== null && awayP !== null) {
            const row = {
              match_id: fix.id,
              user_id: p.id,
              home_score: homeP,
              away_score: awayP,
              is_auto: true,
              updated_at: new Date().toISOString(),
            };
            await sbUpsert('match_predictions', row);
            if (!predMap[fix.id]) predMap[fix.id] = {};
            predMap[fix.id][p.id] = row;
          }
        }
      }

      const ovRow = {
        match_id: fix.id,
        status: desiredStatus,
        home_score: hScore,
        away_score: aScore,
        minute,
        kickoff_iso: kickoffIso || prevOv.kickoff_iso || null,
        date_label: dateLabel || prevOv.date_label || null,
        updated_at: new Date().toISOString(),
      };
      await sbUpsert('match_overrides', ovRow);
      existingOverrides[fix.id] = ovRow;
      scoreUpdates += 1;
    }
  }

  if (oddsChanged) {
    await sbUpsert('league_settings', {
      key: 'winner_odds',
      value: mergedOdds,
      updated_at: new Date().toISOString(),
    });
  }
  return { oddsChanged, scoreUpdates };
}

async function runWorker(mode: 'fast' | 'cron') {
  const vapidPrivKey = (Deno.env.get('VAPID_PRIVATE_KEY') || '').trim();
  const now = new Date();
  const nowMs = now.getTime();
  const quietNow = isIsraelQuietHours(now);

  const [players, preds, overrides, challenges, challengeBets, adminEvents, settings] = await Promise.all([
    sbGet('league_players?select=*'),
    sbGet('match_predictions?select=*'),
    sbGet('match_overrides?select=*'),
    sbGet('challenges?select=*'),
    sbGet('challenge_bets?select=*'),
    sbGet('admin_events?select=*&order=created_at.desc&limit=40'),
    sbGet('league_settings?select=*'),
  ]);

  const chBetMap: Record<string, Record<string, number>> = {};
  for (const b of challengeBets) {
    if (!chBetMap[b.challenge_id]) chBetMap[b.challenge_id] = {};
    chBetMap[b.challenge_id][b.user_id] = Number(b.option_index);
  }

  const settingsMap = Object.fromEntries(settings.map((s: any) => [s.key, s.value]));
  const sentLog: Record<string, string> =
    settingsMap.push_sent_log && typeof settingsMap.push_sent_log === 'object' ? { ...settingsMap.push_sent_log } : {};
  let sentLogDirty = false;
  let totalSent = 0;

  const predMap: Record<string, Record<string, any>> = {};
  for (const r of preds) {
    if (!predMap[r.match_id]) predMap[r.match_id] = {};
    predMap[r.match_id][r.user_id] = r;
  }
  const ovMap = Object.fromEntries(overrides.map((o: any) => [o.match_id, o]));

  let syncStats = { oddsChanged: false, scoreUpdates: 0 };
  if (mode !== 'fast') {
    syncStats = await syncWinnerOddsAndLiveScores(players, predMap, ovMap, settingsMap.winner_odds);
  }

  if (!vapidPrivKey) {
    return { ok: true, mode, hasVapidKey: false, sent: 0, quietNow, syncStats };
  }

  const matches = FIXTURES.map((f) => {
    const o = ovMap[f.id];
    return {
      ...f,
      status: o ? o.status || 'upcoming' : 'upcoming',
      home_score: o ? o.home_score : null,
      away_score: o ? o.away_score : null,
      kickoffISO: o && o.kickoff_iso ? o.kickoff_iso : f.kickoffISO,
      tbdTime: o && o.kickoff_iso ? false : f.tbdTime,
    };
  });

  const staleEndpointsByUser: Record<string, Set<string>> = {};

  async function notifyPlayer(player: any, dedupKey: string, title: string, body: string, tag: string, respectQuiet = false) {
    if (sentLog[dedupKey]) return;
    const prefs = player.notif_prefs || {};
    const subs = Array.isArray(prefs.pushSubs) ? prefs.pushSubs : [];
    if (!subs.length) return;
    if (respectQuiet && quietNow && prefs.quietHours !== false) return;

    let delivered = false;
    for (const sub of subs) {
      if (!sub || !sub.endpoint || !sub.keys) continue;
      try {
        const res = await sendWebPush(sub, { title, body, tag, url: './' }, vapidPrivKey);
        if (res.ok) {
          delivered = true;
          totalSent += 1;
        } else if (res.status === 404 || res.status === 410) {
          if (!staleEndpointsByUser[player.id]) staleEndpointsByUser[player.id] = new Set();
          staleEndpointsByUser[player.id].add(sub.endpoint);
        } else {
          console.warn(`Push HTTP ${res.status} for ${player.id}`);
        }
      } catch (err) {
        console.warn(`Push error for ${player.id}:`, (err as Error).message);
      }
    }
    if (delivered) {
      sentLog[dedupKey] = now.toISOString();
      sentLogDirty = true;
    }
  }

  // 1. First-login admin alerts
  const admins = players.filter((p: any) => p.is_admin);
  for (const ev of adminEvents) {
    if (ev.event_type !== 'first_login') continue;
    if (nowMs - new Date(ev.created_at).getTime() > 24 * 3600 * 1000) continue;
    for (const adm of admins) {
      if (adm.id === ev.user_id) continue;
      await notifyPlayer(adm, `login_${ev.id}_${adm.id}`, 'כניסה ראשונה לאפליקציה 🟢', ev.message, `login-${ev.id}`, false);
    }
  }

  // 2. New & resolved challenges
  for (const ch of challenges) {
    const createdAgeMs = nowMs - new Date(ch.created_at).getTime();
    if (ch.status === 'open' && createdAgeMs < 12 * 3600 * 1000) {
      for (const p of players) {
        const prefs = p.notif_prefs || {};
        if (prefs.newChallenge === false) continue;
        if (ch.created_by === p.name) continue;
        await notifyPlayer(p, `ch_new_${ch.id}_${p.id}`, 'אתגר חדש עלה! ⚡ (+1 נק׳)', ch.title, `ch-new-${ch.id}`, true);
      }
    } else if (ch.status === 'resolved' && createdAgeMs < 7 * 24 * 3600 * 1000) {
      for (const p of players) {
        const prefs = p.notif_prefs || {};
        if (prefs.challengeResult === false) continue;
        await notifyPlayer(p, `ch_res_${ch.id}_${p.id}`, 'תוצאת אתגר עודכנה 🎯', `${ch.title} — בדוק אם זכית ב-+1 נק׳!`, `ch-res-${ch.id}`, true);
      }
    }
  }

  // 3. Before-round & missing-match reminders (cron mode)
  if (mode !== 'fast') {
    const roundsMap: Record<string, any[]> = {};
    for (const m of matches) {
      if (!roundsMap[m.round]) roundsMap[m.round] = [];
      roundsMap[m.round].push(m);
    }
    for (const [roundStr, rMatches] of Object.entries(roundsMap)) {
      const timed = rMatches
        .filter((m) => !m.tbdTime && m.status === 'upcoming')
        .sort((a, b) => new Date(a.kickoffISO).getTime() - new Date(b.kickoffISO).getTime());
      if (!timed.length) continue;
      const firstMatch = timed[0];
      const minsUntil = (new Date(firstMatch.kickoffISO).getTime() - nowMs) / 60000;
      if (minsUntil <= 5 || minsUntil > 195) continue;

      for (const p of players) {
        const prefs = p.notif_prefs || {};
        if (prefs.beforeRound === false) continue;
        const leadMins = Number(prefs.beforeRoundMinutes) || 60;
        if (minsUntil > leadMins + 5) continue;
        const missingCount = rMatches.filter((m) => m.status === 'upcoming' && !(predMap[m.id] && predMap[m.id][p.id])).length;
        if (missingCount === 0) continue;

        const lbl = leadMins <= 35 ? 'חצי שעה' : leadMins <= 75 ? 'שעה' : '3 שעות';
        const mLabel = `${TEAM_NAMES[firstMatch.home]} - ${TEAM_NAMES[firstMatch.away]}`;
        await notifyPlayer(
          p,
          `round_${roundStr}_${p.id}`,
          `⏰ מחזור ${roundStr} נפתח בעוד ${lbl}!`,
          `המשחק הראשון: ${mLabel} · חסרים לך ${missingCount} ניחושים במחזור`,
          `round-${roundStr}`,
          true,
        );
      }
    }

    for (const m of matches) {
      if (m.tbdTime || m.status !== 'upcoming') continue;
      const minsUntil = (new Date(m.kickoffISO).getTime() - nowMs) / 60000;
      if (minsUntil <= 5 || minsUntil > 40) continue;

      const mLabel = `${TEAM_NAMES[m.home]} נגד ${TEAM_NAMES[m.away]}`;
      for (const p of players) {
        const prefs = p.notif_prefs || {};
        if (prefs.missingMatch === false) continue;
        if (predMap[m.id] && predMap[m.id][p.id]) continue;
        await notifyPlayer(
          p,
          `missing_${m.id}_${p.id}`,
          '⚽ שכחת לנחש!',
          `בעוד כ-${Math.round(minsUntil)} דקות: ${mLabel} — לחץ למלא לפני שריקת הפתיחה`,
          `missing-${m.id}`,
          true,
        );
      }
    }

    const matchById: Record<string, any> = Object.fromEntries(matches.map((m) => [m.id, m]));
    for (const ch of challenges) {
      if (ch.status !== 'open' || !ch.match_id) continue;
      const m = matchById[ch.match_id];
      if (!m || m.tbdTime || m.status !== 'upcoming') continue;
      const minsUntil = (new Date(m.kickoffISO).getTime() - nowMs) / 60000;
      if (minsUntil <= 5 || minsUntil > 40) continue;

      const meta = ch.options && !Array.isArray(ch.options) ? ch.options : {};
      const cType = meta.type || 'choice';
      const mLabel = `${TEAM_NAMES[m.home]} - ${TEAM_NAMES[m.away]}`;
      for (const p of players) {
        const prefs = p.notif_prefs || {};
        if (prefs.missingChallenge === false) continue;
        const answered =
          cType === 'free'
            ? Boolean(meta.freeVotes && String(meta.freeVotes[p.id] || '').trim())
            : Boolean(chBetMap[ch.id] && chBetMap[ch.id][p.id] !== undefined);
        if (answered) continue;
        await notifyPlayer(
          p,
          `missing_ch_${ch.id}_${p.id}`,
          '⏳ שכחת לענות על אתגר! (+1 נק׳)',
          `בעוד כ-${Math.round(minsUntil)} דקות (${mLabel}): ${ch.title}`,
          `missing-ch-${ch.id}`,
          true,
        );
      }
    }
  }

  // 4. Finished match results
  for (const m of matches) {
    if (m.status !== 'finished' || m.home_score === null || m.away_score === null) continue;
    const koMs = m.kickoffISO ? new Date(m.kickoffISO).getTime() : 0;
    if (koMs > 0 && nowMs - koMs < 90 * 60 * 1000) continue;
    const scoreTxt = `${TEAM_NAMES[m.home]} ${m.home_score}:${m.away_score} ${TEAM_NAMES[m.away]}`;
    for (const p of players) {
      const prefs = p.notif_prefs || {};
      if (prefs.matchResult === false) continue;
      const myPred = predMap[m.id] && predMap[m.id][p.id];
      const sc = scorePred(myPred, m.home_score, m.away_score, m.round);
      let body = `תוצאה סופית: ${scoreTxt}`;
      if (sc) {
        if (sc.type === 'exact') body = `🎯 פגיעה בול! +${sc.pts} נק׳ (${scoreTxt})`;
        else if (sc.type === 'dir') body = `✅ פגעת בכיוון! +${sc.pts} נק׳ (${scoreTxt})`;
        else body = `הפעם 0 נק׳ (${scoreTxt})`;
      }
      await notifyPlayer(p, `fin_${m.id}_${p.id}`, `הסתיים: ${scoreTxt}`, body, `fin-${m.id}`, true);
    }
  }

  // 5. Custom admin broadcasts (Kobi-only)
  const customBroadcasts = Array.isArray(settingsMap.custom_broadcasts) ? settingsMap.custom_broadcasts : [];
  for (const b of customBroadcasts) {
    if (!b || !b.id || !b.body) continue;
    const deliverMs = b.scheduledFor
      ? new Date(b.scheduledFor).getTime()
      : (b.createdAt ? new Date(b.createdAt).getTime() : 0);
    if (!deliverMs || nowMs < deliverMs - 1500) continue;
    if (nowMs - deliverMs > 24 * 3600 * 1000) continue;
    const targets: string[] = Array.isArray(b.targets) && b.targets.length ? b.targets : ['all'];
    const title = String(b.title || '📣 הודעה מהמהמרים מהכרמל');
    const body = String(b.body);
    for (const p of players) {
      if (!targets.includes('all') && !targets.includes(p.id)) continue;
      await notifyPlayer(p, `bc_${b.id}_${p.id}`, title, body, `bc-${b.id}`, false);
    }
  }

  for (const [uid, staleSet] of Object.entries(staleEndpointsByUser)) {
    const pl = players.find((x: any) => x.id === uid);
    if (!pl) continue;
    const prefs = pl.notif_prefs || {};
    const kept = (prefs.pushSubs || []).filter((s: any) => s && !staleSet.has(s.endpoint));
    await sbPatch(`league_players?id=eq.${uid}`, { notif_prefs: { ...prefs, pushSubs: kept } });
  }

  if (sentLogDirty) {
    const entries = Object.entries(sentLog)
      .sort((a, b) => String(b[1]).localeCompare(String(a[1])))
      .slice(0, 400);
    await sbUpsert('league_settings', {
      key: 'push_sent_log',
      value: Object.fromEntries(entries),
      updated_at: now.toISOString(),
    });
  }

  return { ok: true, mode, hasVapidKey: true, sent: totalSent, quietNow, syncStats };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }
  try {
    let mode: 'fast' | 'cron' = 'cron';
    let delaySec = 0;
    if (req.method === 'POST') {
      try {
        const body = await req.json();
        if (body && body.mode === 'fast') mode = 'fast';
        const d = Number(body && body.delaySec);
        if (Number.isFinite(d) && d > 0 && d <= 65) delaySec = d;
      } catch {
        // empty body defaults to cron
      }
    }
    if (delaySec > 0) {
      await new Promise((r) => setTimeout(r, delaySec * 1000));
    }
    const result = await runWorker(mode);
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('push-worker error:', err);
    return new Response(JSON.stringify({ ok: false, error: String(err) }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  }
});
