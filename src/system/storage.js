const { app } = require('electron');
const fs = require('fs');
const path = require('path');

class Store {
    configPath = path.join(app.getPath('userData'), 'data.json');
    
    constructor() {
        this.isExist = fs.existsSync(this.configPath);
        if (!this.isExist) {
            this.#saveConfig([]);
        }
    }

    getAllHosts() {
        return this.#loadConfig();
    }

    createHost(host) {
        const data = this.#loadConfig();

        let id = 1;
        if (data.length !== 0) {
            id = data.length + 1;
        }

        data.push(Object.assign({'id': id}, host));
        return this.#saveConfig(data);
    }

    deleteHost(id) {
        const data = this.#loadConfig();
        const newData = data.filter(item => item.id !== id);
        return this.#saveConfig(newData);
    }

    #saveConfig(data) {
        try {
            fs.writeFileSync(this.configPath, JSON.stringify(data, null, 2), 'utf-8');
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    #loadConfig() {
        try {
            if (fs.existsSync(this.configPath)) {
                const rawData = fs.readFileSync(this.configPath, 'utf-8');
                return JSON.parse(rawData);
            }
            return null;
        } catch (error) {
            console.error('JSON reading error:', error);
            return null;
        }
    }
}

module.exports = Store;
