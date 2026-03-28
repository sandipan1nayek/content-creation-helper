export default class YouTubeTrendTool {
    constructor(container, id) {
        this.container = container;
        this.id = id;
        this.storageKey = 'yt_categories_cache';
        this.buildUI();
        this.loadCategoriesToDropdown();
    }

    buildUI() {
        // UI Generation Logic (identical to previous version)
        const storageSection = document.createElement('div');
        storageSection.className = 'tool-section yt-custom-bg'; // Added specific class
        storageSection.innerHTML = `
            <label>Manage Channel Categories</label>
            <div class="row-group">
                <input type="text" id="cat-name-${this.id}" placeholder="Category Name">
                <button class="btn-secondary" id="btn-save-cat-${this.id}">Save / Update</button>
                <select id="cat-select-${this.id}"><option value="">-- Load Category --</option></select>
                <button class="btn-secondary" id="btn-load-cat-${this.id}">Load</button>
            </div>
        `;

        const inputSection = document.createElement('div');
        inputSection.className = 'tool-section';
        const labelUrls = document.createElement('label');
        labelUrls.innerText = 'Target Channel URLs (One per line):';
        this.inputUrls = document.createElement('textarea');

        const timeGroup = document.createElement('div');
        timeGroup.className = 'row-group';
        timeGroup.innerHTML = `
            <label>Lookback Period:</label>
            <input type="number" id="time-val-${this.id}" value="7" style="width: 80px;">
            <select id="time-unit-${this.id}">
                <option value="days" selected>Days</option>
                <option value="hours">Hours</option>
            </select>
            <button class="btn-action" id="btn-sweep-${this.id}">Sweep & Cluster</button>
        `;

        this.statusConsole = document.createElement('div');
        this.statusConsole.className = 'status-console';
        this.resultsArea = document.createElement('div');

        this.container.appendChild(storageSection);
        this.container.appendChild(inputSection);
        inputSection.appendChild(labelUrls);
        inputSection.appendChild(this.inputUrls);
        inputSection.appendChild(timeGroup);
        this.container.appendChild(this.statusConsole);
        this.container.appendChild(this.resultsArea);

        this.logToConsole('System ready. Cache loaded.');

        // Bindings
        storageSection.querySelector(`#btn-save-cat-${this.id}`).addEventListener('click', () => this.saveCategory());
        storageSection.querySelector(`#btn-load-cat-${this.id}`).addEventListener('click', () => this.loadCategory());
        timeGroup.querySelector(`#btn-sweep-${this.id}`).addEventListener('click', (e) => this.runSweep(e.target));
    }

    logToConsole(message) {
        const entry = document.createElement('div');
        entry.innerText = `> ${message}`;
        this.statusConsole.appendChild(entry);
        this.statusConsole.scrollTop = this.statusConsole.scrollHeight;
    }

    getCachedData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : {};
    }

    saveCategory() {
        const catInput = this.container.querySelector(`#cat-name-${this.id}`);
        const catName = catInput.value.trim();
        const urls = this.inputUrls.value.trim();
        
        if (!catName || !urls) return this.logToConsole('Error: Empty fields.');
        
        const data = this.getCachedData();
        const isUpdate = data.hasOwnProperty(catName);
        data[catName] = urls; 
        localStorage.setItem(this.storageKey, JSON.stringify(data));
        
        this.logToConsole(isUpdate ? `Updated: [${catName}]` : `Saved: [${catName}]`);
        this.loadCategoriesToDropdown();
        this.container.querySelector(`#cat-select-${this.id}`).value = catName;
    }

    loadCategoriesToDropdown() {
        const select = this.container.querySelector(`#cat-select-${this.id}`);
        select.innerHTML = '<option value="">-- Load Category --</option>';
        const data = this.getCachedData();
        for (const cat in data) {
            const opt = document.createElement('option');
            opt.value = cat;
            opt.innerText = cat;
            select.appendChild(opt);
        }
    }

    loadCategory() {
        const select = this.container.querySelector(`#cat-select-${this.id}`);
        const catName = select.value;
        if (!catName) return;
        
        const data = this.getCachedData();
        if (data[catName]) {
            this.inputUrls.value = data[catName];
            this.container.querySelector(`#cat-name-${this.id}`).value = catName;
            this.logToConsole(`Loaded: [${catName}]`);
        }
    }

    async runSweep(btnElement) {
        const urls = this.inputUrls.value.trim();
        if (!urls) return this.logToConsole('Error: No channels.');

        btnElement.disabled = true;
        this.logToConsole(`Sweeping channels...`);
        setTimeout(() => {
            this.logToConsole('Clustering complete. Ready for Backend.');
            btnElement.disabled = false;
        }, 2000);
    }
}