const ping = require('ping');

const Store = require('./storage.js');

async function checkHosts(data) {

  const promises = data.map(async (host) => {
    const res = await ping.promise.probe(host.ip, { timeout: 2 });
    return {
      name: host.name,
      ip: host.ip,
      alive: res.alive,
      time: res.alive ? Math.round(res.time) : null,
    };
  });

  const results = await Promise.allSettled(promises);
  return results.map((r) => (r.status === 'fulfilled' ? r.value : null)).filter(Boolean);
}

async function startPing(win) {

  const store = new Store();
  const data = store.load();

  while (data) {
      const statuses = await checkHosts(data);
      win.webContents.send('data-update', statuses);
  }
}

module.exports = { startPing };
