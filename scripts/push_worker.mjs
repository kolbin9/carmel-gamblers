// Legacy GitHub Actions worker replaced by Supabase Edge Function `push-worker` + pg_cron.
// Kept as a thin trigger so GitHub Actions never runs stale/duplicate sync logic.
const SB_URL = 'https://qgkaubsktblamumyjjbw.supabase.co';
const SB_KEY = 'sb_publishable_2noPRUZUlfqX46XIqll8aA_HKIXdoO1';

async function main() {
  const res = await fetch(`${SB_URL}/functions/v1/push-worker`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
    body: JSON.stringify({ mode: 'cron' })
  });
  const text = await res.text();
  console.log(`Triggered Supabase push-worker: HTTP ${res.status}`, text);
  if (!res.ok) process.exitCode = 1;
}

main().catch((err) => {
  console.error('push_worker forwarder error:', err);
  process.exitCode = 1;
});
