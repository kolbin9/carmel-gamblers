// Automated Web Push Notification Worker for "המהמרים מהכרמל"
// Runs via GitHub Actions every 5 minutes (100% free, zero external push vendors).
import webpush from 'web-push';

const SB_URL = 'https://qgkaubsktblamumyjjbw.supabase.co/rest/v1';
const SB_KEY = 'sb_publishable_2noPRUZUlfqX46XIqll8aA_HKIXdoO1';
const VAPID_PUBLIC_KEY = 'BP591DWTow9tpHFBhAwpvHITHu5wxZ7OijgB1qpO6g5H4C68K54HLMUm16Xgj3BzamSmyC1EN_ekK7iZ_ZXnLG8';
const VAPID_PRIVATE_KEY = (process.env.VAPID_PRIVATE_KEY || '').trim();

if (!VAPID_PRIVATE_KEY) {
  console.error('Missing VAPID_PRIVATE_KEY environment secret!');
  process.exit(1);
}

webpush.setVapidDetails('mailto:carmel-gamblers@kolbin9.github.io', VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

const TEAM_NAMES = {
  mta: 'מכבי ת״א', hta: 'הפועל ת״א', hbs: 'הפועל ב״ש', beitar: 'בית״ר ירושלים',
  mhaifa: 'מכבי חיפה', hhaifa: 'הפועל חיפה', netanya: 'מכבי נתניה', sakhnin: 'בני סכנין',
  hjlm: 'הפועל ירושלים', ks: 'קריית שמונה', tiberias: 'עירוני טבריה',
  hpt: 'הפועל פ״ת', mpt: 'מכבי פ״ת', hrg: 'הפועל ר״ג'
};

const FIXTURES = [{"id": "r15_hjlm_hpt", "round": 15, "home": "hjlm", "away": "hpt", "kickoffISO": "2026-12-18T14:00:00+02:00", "tbdTime": false}, {"id": "r15_hta_hhaifa", "round": 15, "home": "hta", "away": "hhaifa", "kickoffISO": "2026-12-19T15:00:00+02:00", "tbdTime": false}, {"id": "r15_tiberias_ks", "round": 15, "home": "tiberias", "away": "ks", "kickoffISO": "2026-12-19T18:00:00+02:00", "tbdTime": false}, {"id": "r15_mpt_sakhnin", "round": 15, "home": "mpt", "away": "sakhnin", "kickoffISO": "2026-12-19T18:00:00+02:00", "tbdTime": false}, {"id": "r15_netanya_beitar", "round": 15, "home": "netanya", "away": "beitar", "kickoffISO": "2026-12-19T19:30:00+02:00", "tbdTime": false}, {"id": "r15_hbs_hrg", "round": 15, "home": "hbs", "away": "hrg", "kickoffISO": "2026-12-20T20:15:00+02:00", "tbdTime": false}, {"id": "r15_mhaifa_mta", "round": 15, "home": "mhaifa", "away": "mta", "kickoffISO": "2026-12-21T20:30:00+02:00", "tbdTime": false}, {"id": "r16_ks_hjlm", "round": 16, "home": "ks", "away": "hjlm", "kickoffISO": "2026-12-29T19:30:00+02:00", "tbdTime": false}, {"id": "r16_tiberias_mpt", "round": 16, "home": "tiberias", "away": "mpt", "kickoffISO": "2026-12-29T19:30:00+02:00", "tbdTime": false}, {"id": "r16_hpt_mhaifa", "round": 16, "home": "hpt", "away": "mhaifa", "kickoffISO": "2026-12-29T19:45:00+02:00", "tbdTime": false}, {"id": "r16_beitar_sakhnin", "round": 16, "home": "beitar", "away": "sakhnin", "kickoffISO": "2026-12-29T20:00:00+02:00", "tbdTime": false}, {"id": "r16_hhaifa_netanya", "round": 16, "home": "hhaifa", "away": "netanya", "kickoffISO": "2026-12-30T19:45:00+02:00", "tbdTime": false}, {"id": "r16_hrg_hta", "round": 16, "home": "hrg", "away": "hta", "kickoffISO": "2026-12-30T20:00:00+02:00", "tbdTime": false}, {"id": "r16_mta_hbs", "round": 16, "home": "mta", "away": "hbs", "kickoffISO": "2026-12-30T20:30:00+02:00", "tbdTime": false}, {"id": "r17_mhaifa_ks", "round": 17, "home": "mhaifa", "away": "ks", "kickoffISO": "2027-01-02T15:00:00+02:00", "tbdTime": false}, {"id": "r17_netanya_hrg", "round": 17, "home": "netanya", "away": "hrg", "kickoffISO": "2027-01-02T17:30:00+02:00", "tbdTime": false}, {"id": "r17_hjlm_tiberias", "round": 17, "home": "hjlm", "away": "tiberias", "kickoffISO": "2027-01-02T18:00:00+02:00", "tbdTime": false}, {"id": "r17_sakhnin_hhaifa", "round": 17, "home": "sakhnin", "away": "hhaifa", "kickoffISO": "2027-01-02T18:00:00+02:00", "tbdTime": false}, {"id": "r17_mpt_beitar", "round": 17, "home": "mpt", "away": "beitar", "kickoffISO": "2027-01-02T19:30:00+02:00", "tbdTime": false}, {"id": "r17_hbs_hpt", "round": 17, "home": "hbs", "away": "hpt", "kickoffISO": "2027-01-03T20:15:00+02:00", "tbdTime": false}, {"id": "r17_hta_mta", "round": 17, "home": "hta", "away": "mta", "kickoffISO": "2027-01-04T20:30:00+02:00", "tbdTime": false}, {"id": "r18_hhaifa_beitar", "round": 18, "home": "hhaifa", "away": "beitar", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r18_hrg_sakhnin", "round": 18, "home": "hrg", "away": "sakhnin", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r18_mta_netanya", "round": 18, "home": "mta", "away": "netanya", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r18_hpt_hta", "round": 18, "home": "hpt", "away": "hta", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r18_ks_hbs", "round": 18, "home": "ks", "away": "hbs", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r18_tiberias_mhaifa", "round": 18, "home": "tiberias", "away": "mhaifa", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r18_hjlm_mpt", "round": 18, "home": "hjlm", "away": "mpt", "kickoffISO": "2027-01-09T19:00:00+02:00", "tbdTime": true}, {"id": "r19_mhaifa_hjlm", "round": 19, "home": "mhaifa", "away": "hjlm", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r19_hbs_tiberias", "round": 19, "home": "hbs", "away": "tiberias", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r19_hta_ks", "round": 19, "home": "hta", "away": "ks", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r19_netanya_hpt", "round": 19, "home": "netanya", "away": "hpt", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r19_sakhnin_mta", "round": 19, "home": "sakhnin", "away": "mta", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r19_beitar_hrg", "round": 19, "home": "beitar", "away": "hrg", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r19_mpt_hhaifa", "round": 19, "home": "mpt", "away": "hhaifa", "kickoffISO": "2027-01-16T19:00:00+02:00", "tbdTime": true}, {"id": "r20_hrg_hhaifa", "round": 20, "home": "hrg", "away": "hhaifa", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r20_mta_beitar", "round": 20, "home": "mta", "away": "beitar", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r20_hpt_sakhnin", "round": 20, "home": "hpt", "away": "sakhnin", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r20_ks_netanya", "round": 20, "home": "ks", "away": "netanya", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r20_tiberias_hta", "round": 20, "home": "tiberias", "away": "hta", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r20_hjlm_hbs", "round": 20, "home": "hjlm", "away": "hbs", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r20_mhaifa_mpt", "round": 20, "home": "mhaifa", "away": "mpt", "kickoffISO": "2027-01-23T19:00:00+02:00", "tbdTime": true}, {"id": "r21_hbs_mhaifa", "round": 21, "home": "hbs", "away": "mhaifa", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r21_hta_hjlm", "round": 21, "home": "hta", "away": "hjlm", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r21_netanya_tiberias", "round": 21, "home": "netanya", "away": "tiberias", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r21_sakhnin_ks", "round": 21, "home": "sakhnin", "away": "ks", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r21_beitar_hpt", "round": 21, "home": "beitar", "away": "hpt", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r21_hhaifa_mta", "round": 21, "home": "hhaifa", "away": "mta", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r21_mpt_hrg", "round": 21, "home": "mpt", "away": "hrg", "kickoffISO": "2027-01-30T19:00:00+02:00", "tbdTime": true}, {"id": "r22_mta_hrg", "round": 22, "home": "mta", "away": "hrg", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r22_hpt_hhaifa", "round": 22, "home": "hpt", "away": "hhaifa", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r22_ks_beitar", "round": 22, "home": "ks", "away": "beitar", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r22_tiberias_sakhnin", "round": 22, "home": "tiberias", "away": "sakhnin", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r22_hjlm_netanya", "round": 22, "home": "hjlm", "away": "netanya", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r22_mhaifa_hta", "round": 22, "home": "mhaifa", "away": "hta", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r22_hbs_mpt", "round": 22, "home": "hbs", "away": "mpt", "kickoffISO": "2027-02-06T19:00:00+02:00", "tbdTime": true}, {"id": "r23_hta_hbs", "round": 23, "home": "hta", "away": "hbs", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r23_netanya_mhaifa", "round": 23, "home": "netanya", "away": "mhaifa", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r23_sakhnin_hjlm", "round": 23, "home": "sakhnin", "away": "hjlm", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r23_beitar_tiberias", "round": 23, "home": "beitar", "away": "tiberias", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r23_hhaifa_ks", "round": 23, "home": "hhaifa", "away": "ks", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r23_hrg_hpt", "round": 23, "home": "hrg", "away": "hpt", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r23_mpt_mta", "round": 23, "home": "mpt", "away": "mta", "kickoffISO": "2027-02-13T19:00:00+02:00", "tbdTime": true}, {"id": "r24_hpt_mta", "round": 24, "home": "hpt", "away": "mta", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r24_ks_hrg", "round": 24, "home": "ks", "away": "hrg", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r24_tiberias_hhaifa", "round": 24, "home": "tiberias", "away": "hhaifa", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r24_hjlm_beitar", "round": 24, "home": "hjlm", "away": "beitar", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r24_mhaifa_sakhnin", "round": 24, "home": "mhaifa", "away": "sakhnin", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r24_hbs_netanya", "round": 24, "home": "hbs", "away": "netanya", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r24_hta_mpt", "round": 24, "home": "hta", "away": "mpt", "kickoffISO": "2027-02-20T19:00:00+02:00", "tbdTime": true}, {"id": "r25_netanya_hta", "round": 25, "home": "netanya", "away": "hta", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r25_sakhnin_hbs", "round": 25, "home": "sakhnin", "away": "hbs", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r25_beitar_mhaifa", "round": 25, "home": "beitar", "away": "mhaifa", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r25_hhaifa_hjlm", "round": 25, "home": "hhaifa", "away": "hjlm", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r25_hrg_tiberias", "round": 25, "home": "hrg", "away": "tiberias", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r25_mta_ks", "round": 25, "home": "mta", "away": "ks", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r25_hpt_mpt", "round": 25, "home": "hpt", "away": "mpt", "kickoffISO": "2027-02-27T19:00:00+02:00", "tbdTime": true}, {"id": "r26_ks_hpt", "round": 26, "home": "ks", "away": "hpt", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}, {"id": "r26_tiberias_mta", "round": 26, "home": "tiberias", "away": "mta", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}, {"id": "r26_hjlm_hrg", "round": 26, "home": "hjlm", "away": "hrg", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}, {"id": "r26_mhaifa_hhaifa", "round": 26, "home": "mhaifa", "away": "hhaifa", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}, {"id": "r26_hbs_beitar", "round": 26, "home": "hbs", "away": "beitar", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}, {"id": "r26_hta_sakhnin", "round": 26, "home": "hta", "away": "sakhnin", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}, {"id": "r26_mpt_netanya", "round": 26, "home": "mpt", "away": "netanya", "kickoffISO": "2027-03-06T19:00:00+02:00", "tbdTime": true}];

const sbHeaders = {
  apikey: SB_KEY,
  Authorization: `Bearer ${SB_KEY}`,
  'Content-Type': 'application/json'
};

async function sbGet(path) {
  const res = await fetch(`${SB_URL}/${path}`, { headers: sbHeaders });
  if (!res.ok) throw new Error(`Supabase GET ${path} failed: ${res.status}`);
  return res.json();
}

async function sbUpsert(table, payload) {
  const res = await fetch(`${SB_URL}/${table}`, {
    method: 'POST',
    headers: { ...sbHeaders, Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) console.warn(`Supabase upsert ${table} failed: ${res.status}`);
}

async function sbPatch(path, payload) {
  const res = await fetch(`${SB_URL}/${path}`, {
    method: 'PATCH',
    headers: sbHeaders,
    body: JSON.stringify(payload)
  });
  if (!res.ok) console.warn(`Supabase patch ${path} failed: ${res.status}`);
}

function isIsraelQuietHours(now) {
  const hourStr = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hour: '2-digit', hour12: false }).format(now);
  const h = parseInt(hourStr, 10);
  return h >= 23 || h < 8;
}

function scorePred(pred, home, away, round) {
  if (!pred) return null;
  const playoff = Number(round) >= 27;
  if (pred.home_score === home && pred.away_score === away) return { type: 'exact', pts: playoff ? 5 : 3 };
  const pd = pred.home_score - pred.away_score;
  const rd = home - away;
  if ((pd > 0 && rd > 0) || (pd < 0 && rd < 0) || (pd === 0 && rd === 0)) return { type: 'dir', pts: playoff ? 2 : 1 };
  return { type: 'miss', pts: 0 };
}

async function main() {
  const now = new Date();
  const nowMs = now.getTime();
  const quietNow = isIsraelQuietHours(now);

  const [players, preds, overrides, challenges, adminEvents, settings] = await Promise.all([
    sbGet('league_players?select=*'),
    sbGet('match_predictions?select=*'),
    sbGet('match_overrides?select=*'),
    sbGet('challenges?select=*'),
    sbGet('admin_events?select=*&order=created_at.desc&limit=40'),
    sbGet('league_settings?key=eq.push_sent_log&select=*')
  ]);

  const sentLog = (settings[0] && settings[0].value && typeof settings[0].value === 'object') ? { ...settings[0].value } : {};
  let sentLogDirty = false;
  let totalSent = 0;

  // Map predictions by matchId -> userId -> row
  const predMap = {};
  for (const r of preds) {
    if (!predMap[r.match_id]) predMap[r.match_id] = {};
    predMap[r.match_id][r.user_id] = r;
  }

  // Merge overrides into fixtures
  const ovMap = Object.fromEntries(overrides.map(o => [o.match_id, o]));
  const matches = FIXTURES.map(f => {
    const o = ovMap[f.id];
    return {
      ...f,
      status: o ? (o.status || 'upcoming') : 'upcoming',
      home_score: o ? o.home_score : null,
      away_score: o ? o.away_score : null,
      kickoffISO: (o && o.kickoff_iso) ? o.kickoff_iso : f.kickoffISO,
      tbdTime: (o && o.kickoff_iso) ? false : f.tbdTime
    };
  });

  // Helper to send a deduplicated push to a specific player
  const staleEndpointsByUser = {};
  async function notifyPlayer(player, dedupKey, title, body, tag, respectQuiet = false) {
    if (sentLog[dedupKey]) return;
    const prefs = player.notif_prefs || {};
    const subs = Array.isArray(prefs.pushSubs) ? prefs.pushSubs : [];
    if (!subs.length) return;
    if (respectQuiet && quietNow && prefs.quietHours !== false) return;

    let delivered = false;
    for (const sub of subs) {
      if (!sub || !sub.endpoint || !sub.keys) continue;
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: sub.keys },
          JSON.stringify({ title, body, tag, url: './' })
        );
        delivered = true;
        totalSent += 1;
      } catch (err) {
        if (err && (err.statusCode === 404 || err.statusCode === 410)) {
          if (!staleEndpointsByUser[player.id]) staleEndpointsByUser[player.id] = new Set();
          staleEndpointsByUser[player.id].add(sub.endpoint);
        } else {
          console.warn(`Push error for ${player.id}:`, err?.statusCode || err?.message);
        }
      }
    }
    if (delivered) {
      sentLog[dedupKey] = now.toISOString();
      sentLogDirty = true;
    }
  }

  // 1. FIRST-LOGIN ALERTS TO ADMINS (kobi & shai)
  const admins = players.filter(p => p.is_admin);
  for (const ev of adminEvents) {
    if (ev.event_type !== 'first_login') continue;
    // Only push events from last 24h so old events don't spam
    if (nowMs - new Date(ev.created_at).getTime() > 24 * 3600 * 1000) continue;
    for (const adm of admins) {
      if (adm.id === ev.user_id) continue;
      await notifyPlayer(adm, `login_${ev.id}_${adm.id}`, 'כניסה ראשונה לאפליקציה 🟢', ev.message, `login-${ev.id}`, false);
    }
  }

  // 2. NEW CHALLENGES & RESOLVED CHALLENGES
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

  // 3. BEFORE-ROUND REMINDERS (30m / 60m / 180m before first match of round, ONLY if missing predictions!)
  const roundsMap = {};
  for (const m of matches) {
    if (!roundsMap[m.round]) roundsMap[m.round] = [];
    roundsMap[m.round].push(m);
  }
  for (const [roundStr, rMatches] of Object.entries(roundsMap)) {
    const timed = rMatches.filter(m => !m.tbdTime && m.status === 'upcoming').sort((a, b) => new Date(a.kickoffISO) - new Date(b.kickoffISO));
    if (!timed.length) continue;
    const firstMatch = timed[0];
    const minsUntil = (new Date(firstMatch.kickoffISO).getTime() - nowMs) / 60000;
    if (minsUntil <= 5 || minsUntil > 195) continue;

    for (const p of players) {
      const prefs = p.notif_prefs || {};
      if (prefs.beforeRound === false) continue;
      const leadMins = Number(prefs.beforeRoundMinutes) || 60;
      if (minsUntil > leadMins + 5) continue;
      const missingCount = rMatches.filter(m => m.status === 'upcoming' && !(predMap[m.id] && predMap[m.id][p.id])).length;
      if (missingCount === 0) continue;

      const lbl = leadMins <= 35 ? 'חצי שעה' : (leadMins <= 75 ? 'שעה' : '3 שעות');
      const mLabel = `${TEAM_NAMES[firstMatch.home]} - ${TEAM_NAMES[firstMatch.away]}`;
      await notifyPlayer(
        p,
        `round_${roundStr}_${p.id}`,
        `⏰ מחזור ${roundStr} נפתח בעוד ${lbl}!`,
        `המשחק הראשון: ${mLabel} · חסרים לך ${missingCount} ניחושים במחזור`,
        `round-${roundStr}`,
        true
      );
    }
  }

  // 4. SINGLE UNPREDICTED MATCH REMINDER (10 to 40 mins before kickoff, ONLY if player didn't predict!)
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
        true
      );
    }
  }

  // 5. FINISHED MATCH RESULTS
  for (const m of matches) {
    if (m.status !== 'finished' || m.home_score === null || m.away_score === null) continue;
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

  // Clean up expired subscriptions
  for (const [uid, staleSet] of Object.entries(staleEndpointsByUser)) {
    const pl = players.find(x => x.id === uid);
    if (!pl) continue;
    const prefs = pl.notif_prefs || {};
    const kept = (prefs.pushSubs || []).filter(s => s && !staleSet.has(s.endpoint));
    await sbPatch(`league_players?id=eq.${uid}`, { notif_prefs: { ...prefs, pushSubs: kept } });
  }

  // Save dedup log back to Supabase (trim to latest 400 keys)
  if (sentLogDirty) {
    const entries = Object.entries(sentLog).sort((a, b) => String(b[1]).localeCompare(String(a[1]))).slice(0, 400);
    await sbUpsert('league_settings', {
      key: 'push_sent_log',
      value: Object.fromEntries(entries),
      updated_at: now.toISOString()
    });
  }

  console.log(`Push worker finished cleanly. Sent ${totalSent} push notification(s).`);
}

main().catch(err => {
  console.error('Worker fatal error:', err);
  process.exit(1);
});
