const ping = require('ping');
const { setTimeout } = require('node:timers/promises');

const Store = require('./storage.js');
const store = new Store();
let hosts = store.getAllHosts();
let startPing = null;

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

async function pingWorker(win) {
  while (true) {

    if (hosts.length === 0) {
      await new Promise((resolve) => {
        startPing = resolve;
      });
    }
    const statuses = await checkHosts(hosts);
    console.log(statuses);
    win.webContents.send('data-update', statuses);
    await setTimeout(2000);
  }
}

async function refreshHosts() {
  hosts = await store.getAllHosts();
  if (startPing) {
    startPing();
    startPing = null;
  }
}

module.exports = { pingWorker, refreshHosts };
