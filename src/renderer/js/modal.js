export class Modal {
    #controller = null;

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
        this.nameChecked = false;
        this.ipChecked = false;
        this.disableCreateBtn();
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

    isNameValid(name) {
        if (typeof name !== 'string') return false;

        const regex = /^(?=.{1,253}$)(?:(?!-)[a-zA-Z0-9-]{1,63}(?<!-)\.)*(?!-)[a-zA-Z0-9-]{1,63}(?<!-)$/;
        this.nameChecked = regex.test(name);
        return this.nameChecked;
    }

    renderNameInput() {
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'Enter name of host';

        nameInput.addEventListener('input', (event) => {
            this.isNameValid(event.target.value) && this.ipChecked ? this.enableCreateBtn() : this.disableCreateBtn();
        });
        this.nameInput = nameInput;
        this.modal.append(nameInput);
    }

    isIpValid(ip) {
        if (typeof ip !== 'string') return false;

        const regex = /^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)){3}$/;
        this.ipChecked = regex.test(ip);
        return this.ipChecked;
    }

    renderIpInput() {
        const IpInput = document.createElement('input');
        IpInput.type = 'text';
        IpInput.placeholder = 'Enter IP address';

        IpInput.addEventListener('input', (event) => {
            this.isIpValid(event.target.value) && this.nameChecked ? this.enableCreateBtn() : this.disableCreateBtn();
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

        this.#controller = new AbortController();
        const { signal } = this.#controller;

        this.createBtn.addEventListener('mouseenter', () => {
            this.createBtn.style.backgroundColor = '#005a9e'
        }, { signal });

        this.createBtn.addEventListener('mouseleave', () => {
            this.createBtn.style.backgroundColor = '#1d4ed8'
        }, { signal });

        this.createBtn.addEventListener('click', async () => {

            const data = await window.api.loadJson();
            console.log(data);
            data.push({ name: this.nameInput.value, ip: this.IpInput.value });

            const result = await window.api.saveJson(data);
            if (result.success) {
                await this.onSaveCallback();
                this.close();
            }
        }, { signal });

    }

    disableCreateBtn() {
        this.createBtn.style.cursor = 'default';
        this.createBtn.style.backgroundColor = '#4b4e54';
        if (this.#controller) {
            this.#controller.abort();
            this.#controller = null;
        }
    }

    handleClick(event) {

    }

    handleKeyDown(event) {

    }
}
