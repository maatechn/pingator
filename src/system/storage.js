const { app } = require('electron');
const fs = require('fs');
const path = require('path');

class Store {
    filePath = path.join(app.getPath('userData'), 'data.json');
    
    constructor() {
        this.isExist = fs.existsSync(this.filePath);
        if (!this.isExist) {
            this.save([]);
        }
    }

    save(data) {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    load() {
        try {
            if (fs.existsSync(this.filePath)) {
                const rawData = fs.readFileSync(this.filePath, 'utf-8');
                return JSON.parse(rawData);
            }
            return null;
        } catch (error) {
            console.error('Ошибка чтения JSON:', error);
            return null;
        }
    }
}

module.exports = Store;
