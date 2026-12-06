export class Card {
    contextMenu = null;

    constructor(name, ip) {
        this.name = name;
        this.ip = ip;
    }

    setStatus(status) {
        //draft
        const container = this.card.querySelector('.status-badge');
        if (container.classList.length > 1) return;
        container.classList.add('status-badge--' + status);
        container.insertAdjacentText('afterbegin', status.charAt(0).toUpperCase() + status.slice(1));
    }

    static createGrid() {
        const grid = document.createElement('div');
        grid.className = 'hosts-grid';
        document.querySelector('main').append(grid);
        Card.grid = grid;
    }

    static clearGrid() {
        Card.grid.innerHTML = '';
    }

    view() {
        const card = document.createElement('div');
        card.className = 'host-card';

        card.innerHTML = `
            <div class="host-card__header">
                <span class="status-badge">
                    <span class="status-dot"></span>
                </span>
            </div>
            <div class="host-card__name" title="${this.name}">${this.name}</div>
            <div class="host-card__ip-box">
                <span class="host-card__ip-label">IPv4</span>
                <span class="host-card__ip">${this.ip}</span>
            </div>
        `;

        card.addEventListener('contextmenu', (event) => {
            this.viewContextMenu(event.clientX, event.clientY);
        });
        
        this.card = card;
        Card.grid.append(card);
    }

    viewContextMenu(x, y) {
        if (this.contextMenu) {
            this.contextMenu.remove();
        }

        const contextMenu = document.createElement('ul');
        contextMenu.className = 'context-menu';
        contextMenu.innerHTML = '<li>Delete</li>';

        console.log('x: ' + x + ' y: ' + y);
        Object.assign(contextMenu.style, {
            top: y + 'px',
            left: x + 'px'
        });

        contextMenu.addEventListener('click', async () => {

            this.contextMenu.remove();

            let data = await window.api.loadJson();
            data = data.filter(item => item.name !== this.name);

            const result = await window.api.saveJson(data);
            if (result.success) {
                this.card.remove()
            }
        });

        this.contextMenu = contextMenu;
        document.querySelector('main').append(contextMenu);
    }

    static viewAddButton(modal) {
        const btn = document.createElement('button');
        btn.className = 'btn-add';
        btn.ariaLabel = 'Add host';

        btn.addEventListener('click', () => {
            modal.init();
        });

        const card = document.createElement('div');
        card.className = 'host-card';
        card.id = 'add-btn-card';
        card.append(btn);

        Card.grid.append(card);
        return btn;
    }

}
