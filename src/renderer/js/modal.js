export class Modal {

    constructor(onSaveCallback) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        this.modal = modal;
        this.onSaveCallback = onSaveCallback;
    }

    init() {
        this.modal.innerHTML = '<h2>Creating host</h2>';
        this.renderCloseBtn();
        this.renderNameInput();
        this.renderIpInput();
        this.renderCreateBtn();
        document.querySelector('main').append(this.modal);
    }

    close() {
        this.modal.remove();
    }

    renderCloseBtn() {
        const closeBtn = document.createElement('button');
        closeBtn.className = 'form-close-btn';
        closeBtn.innerHTML = `&times;`;

        closeBtn.addEventListener('click', () => {
            this.close();
        });
        this.modal.append(closeBtn);
    }

    renderNameInput() {
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'Enter name of host';

        nameInput.addEventListener('input', (event) => {
            console.log(event);
        });
        this.nameInput = nameInput;
        this.modal.append(nameInput);
    }

    isIpValid(ip) {
        if (typeof ip !== 'string') return false;

        const regex = /^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)){3}$/;
        return regex.test(ip);
    }

    renderIpInput() {
        const IpInput = document.createElement('input');
        IpInput.type = 'text';
        IpInput.placeholder = 'Enter IP address';

        IpInput.addEventListener('input', (event) => {
            this.isIpValid(event.target.value) ? this.enableCreateBtn() : this.disableCreateBtn();
        });
    
        this.IpInput = IpInput;
        this.modal.append(IpInput);
    }

    renderCreateBtn() {
        const createBtn = document.createElement('button');
        createBtn.className = 'btn-submit';
        createBtn.innerHTML = 'Create';

        this.createBtn = createBtn;
        this.modal.append(createBtn);
    }

    enableCreateBtn() {
        this.createBtn.style.backgroundColor = '#1d4ed8';
        this.createBtn.style.cursor = 'pointer';

        const controller = new AbortController();
        this.controller = controller;

        this.createBtn.addEventListener('mouseenter', () => {
            this.createBtn.style.backgroundColor = '#005a9e'
        }, {signal: this.controller.signal });

        this.createBtn.addEventListener('mouseleave', () => {
            this.createBtn.style.backgroundColor = '#1d4ed8'
        }, {signal: this.controller.signal });

        this.createBtn.addEventListener('click', async () => {

            const data = await window.api.loadJson();
            console.log(data);
            data.push({ name: this.nameInput.value, ip: this.IpInput.value });

            const result = await window.api.saveJson(data);
            if (result.success) {
                await this.onSaveCallback();
                this.close();
            }
        }, {signal: this.controller.signal });

    }

    disableCreateBtn() {
        this.createBtn.style.cursor = 'default';
        this.createBtn.style.backgroundColor = '#4b4e54';
        this.controller.abort();
        this.createBtn.removeEventListener('click', () => {});
    }

    handleClick(event) {

    }

    handleKeyDown(event) {

    }
}
