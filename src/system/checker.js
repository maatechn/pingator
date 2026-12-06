const ping = require('ping');

const test_hosts = [
    '0.0.0.0',
    '192.168.1.1',
    '127.0.0.1'
];

async function checkHosts() {

  const promises = test_hosts.map(async (host) => {
    const res = await ping.promise.probe(host, {
      timeout: 2,
    });
    return {
      host: res.host,
      alive: res.alive,
      time: res.alive ? Math.round(res.time) : null, 
    };
  });

  const results = await Promise.allSettled(promises);
  return results.map((r) => (r.status === 'fulfilled' ? r.value : null)).filter(Boolean);
}

async function startPing() {
    while (true) {
        const statuses = await checkHosts();
        console.log(statuses);
    }
}

module.exports = { startPing };
