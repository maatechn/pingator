import { createPreloader } from './preloader.js';
import { Card } from './card.js';
import { Modal } from './modal.js';

// header buttons handlers
document.getElementById('min-btn').addEventListener('click', () => window.windowControls.minimize());
document.getElementById('max-btn').addEventListener('click', () => window.windowControls.maximize());
document.getElementById('close-btn').addEventListener('click', () => window.windowControls.close());

const content = document.querySelector('main');
content.append(createPreloader());

const modal = new Modal(updateContent);

// wait loading
window.api.onPush((result) => {
    if (result) {
        content.innerHTML = '';
        Card.createGrid();
        updateContent();
    }
});

let cards = [];

window.api.onDataUpdate((data) => {
    //draft
    for (const { name, ip, alive } of data) {
        cards.map((card) => {
            if (name === card.name) {
                card.setStatus(alive ? 'online' : 'offline');
            }
        });
    }
});

async function updateContent() {
    Card.clearGrid();
    cards = [];
    const data = await window.api.getAllHosts();
    for (const { id, name, ip } of data) {
        const card = new Card(id, name, ip);
        card.view();
        cards.push(card);
    }
    Card.viewAddButton(modal);
}
