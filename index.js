class PlantCareApp {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('plantCare_currentUser')) || null;
        this.plants = [];
        this.settings = {};
        this.translations = {
            "en": {
                "app": { "title": "🌿 PlantCare", "greeting": "Your Digital Plant Assistant" },
                "nav": { "dashboard": "Dashboard", "plants": "My Plants", "addPlant": "Add Plant", "reminders": "Reminders", "settings": "Settings" },
                "dashboard": { "title": "Plant Care Dashboard", "totalPlants": "Total Plants", "needsWater": "Need Watering", "needsFertilizer": "Need Fertilizing", "upcomingTasks": "Upcoming Care Tasks" },
                "plants": { "title": "My Plants", "searchPlaceholder": "Search plants...", "filterAll": "All Plants", "filterNeedsWater": "Needs Watering", "filterHealthy": "Healthy", "noPlants": "No plants yet. Add your first plant!", "needsWater": "Needs Water", "healthy": "Healthy" },
                "addPlant": { "title": "Add New Plant", "name": "Plant Name", "type": "Plant Type", "typeIndoor": "Indoor Plant", "typeOutdoor": "Outdoor Plant", "typeSucculent": "Succulent", "typeFlower": "Flowering Plant", "image": "Plant Image URL", "wateringFreq": "Watering Frequency (days)", "fertilizingFreq": "Fertilizing Frequency (days)", "lastWatered": "Last Watered", "submit": "Add Plant" },
                "plantDetail": { "name": "Name", "type": "Type", "lastWatered": "Last Watered", "nextWatering": "Next Watering", "nextFertilizing": "Next Fertilizing", "wateringFreq": "Watering Frequency", "fertilizingFreq": "Fertilizing Frequency", "water": "Water Plant", "edit": "Edit", "delete": "Delete", "deleteConfirm": "Are you sure you want to delete this plant?" },
                "reminders": { "title": "Reminder Settings", "notificationType": "Notification Type", "pushNotifications": "Push Notifications", "email": "Email", "listIndicator": "List Indicator", "dailyReminder": "Daily Reminder Time", "save": "Save Settings", "upcoming": "Upcoming Reminders" },
                "settings": { "title": "Settings", "dataManagement": "Data Management", "export": "Export Data", "import": "Import Data", "clear": "Clear All Data", "display": "Display", "darkMode": "Dark Mode", "dateFormat": "Date Format", "clearConfirm": "Are you sure you want to clear all data?" },
                "notifications": { "plantAdded": "Plant added successfully!", "plantUpdated": "Plant updated successfully!", "plantDeleted": "Plant deleted successfully!", "plantWatered": "Plant watered! Next watering scheduled.", "settingsSaved": "Settings saved successfully!" }
            },
            "hu": {
                "app": { "title": "🌿 PlantCare", "greeting": "Digitális Növénygondozó Asszisztensed" },
                "nav": { "dashboard": "Irányítópult", "plants": "Növényeim", "addPlant": "Növény hozzáadása", "reminders": "Emlékeztetők", "settings": "Beállítások" },
                "dashboard": { "title": "Növénygondozási Irányítópult", "totalPlants": "Összes növény", "needsWater": "Öntözést igényel", "needsFertilizer": "Tápoldatozást igényel", "upcomingTasks": "Következő gondozási feladatok" },
                "plants": { "title": "Növényeim", "searchPlaceholder": "Növények keresése...", "filterAll": "Összes növény", "filterNeedsWater": "Öntözést igényel", "filterHealthy": "Egészséges", "noPlants": "Még nincs növényed. Adj hozzá az elsőt!", "needsWater": "Öntözést igényel", "healthy": "Egészséges" },
                "addPlant": { "title": "Új növény hozzáadása", "name": "Növény neve", "type": "Növény típusa", "typeIndoor": "Beltéri növény", "typeOutdoor": "Kültéri növény", "typeSucculent": "Pozsgás", "typeFlower": "Virágos növény", "image": "Növény kép URL", "wateringFreq": "Öntözési gyakoriság (nap)", "fertilizingFreq": "Tápoldatozási gyakoriság (nap)", "lastWatered": "Utolsó öntözés", "submit": "Növény hozzáadása" },
                "plantDetail": { "name": "Név", "type": "Típus", "lastWatered": "Utolsó öntözés", "nextWatering": "Következő öntözés", "nextFertilizing": "Következő tápoldatozás", "wateringFreq": "Öntözési gyakoriság", "fertilizingFreq": "Tápoldatozási gyakoriság", "water": "Növény öntözése", "edit": "Szerkesztés", "delete": "Törlés", "deleteConfirm": "Biztosan törölni szeretnéd ezt a növényt?" },
                "reminders": { "title": "Emlékeztető beállítások", "notificationType": "Értesítési típus", "pushNotifications": "Push értesítések", "email": "E-mail", "listIndicator": "Lista jelzés", "dailyReminder": "Napi emlékeztető ideje", "save": "Beállítások mentése", "upcoming": "Következő emlékeztetők" },
                "settings": { "title": "Beállítások", "dataManagement": "Adatkezelés", "export": "Adatok exportálása", "import": "Adatok importálása", "clear": "Összes adat törlése", "display": "Megjelenítés", "darkMode": "Sötét mód", "dateFormat": "Dátum formátum", "clearConfirm": "Biztosan törölni szeretnéd az összes adatot?" },
                "notifications": { "plantAdded": "Növény sikeresen hozzáadva!", "plantUpdated": "Növény sikeresen frissítve!", "plantDeleted": "Növény sikeresen törölve!", "plantWatered": "Növény megöntözve! Következő öntözés beütemezve.", "settingsSaved": "Beállítások sikeresen mentve!" }
            }
        };
        
      
        this.initAuthListeners();
        this.checkAuthStatus();
    }

    initAuthListeners() {
        document.getElementById('show-register').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('login-form').classList.remove('active');
            document.getElementById('register-form').classList.add('active');
            document.getElementById('auth-subtitle').textContent = "Hozz létre egy fiókot a kezdéshez.";
            this.clearAuthError();
        });

        document.getElementById('show-login').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('register-form').classList.remove('active');
            document.getElementById('login-form').classList.add('active');
            document.getElementById('auth-subtitle').textContent = "Üdv újra! Kérlek, jelentkezz be.";
            this.clearAuthError();
        });

        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('logout-btn').addEventListener('click', () => {
            this.logout();
        });
    }

    checkAuthStatus() {
        if (this.currentUser) {
            this.showApp();
        } else {
            this.showAuth();
        }
    }

    showAuth() {
        document.getElementById('auth-section').style.display = 'flex';
        document.getElementById('app-container').style.display = 'none';
    }

  showApp() {
        document.getElementById('auth-section').style.display = 'none';
        document.getElementById('app-container').style.display = 'block';
        document.getElementById('user-greeting').textContent = `Szia, ${this.currentUser.username}`;
        this.loadUserData();
        this.init();
    }

   handleRegister() {
        const username = document.getElementById('reg-username').value.trim();
        const password = document.getElementById('reg-password').value;
        const confirm = document.getElementById('reg-password-confirm').value;
        if (password !== confirm) {
            this.showAuthError("A jelszavak nem egyeznek!");
            return;
        }

        const users = JSON.parse(localStorage.getItem('plantCare_users')) || [];
        if (users.find(u => u.username === username)) {
            this.showAuthError("Ez a felhasználónév már létezik!");
            return;
        }
        const newUser = { username, password };
        users.push(newUser);
        localStorage.setItem('plantCare_users', JSON.stringify(users));
        document.getElementById('register-form').reset();
        document.getElementById('register-form').classList.remove('active');
        document.getElementById('login-form').classList.add('active');
        const subtitle = document.getElementById('auth-subtitle');
        subtitle.textContent = "A regisztráció sikeres! Jelentkezz be.";
        subtitle.style.color = "#10b981";
        
        this.clearAuthError();
    }

    handleLogin() {
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value;

        const users = JSON.parse(localStorage.getItem('plantCare_users')) || [];
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            this.currentUser = user;
            localStorage.setItem('plantCare_currentUser', JSON.stringify(user));
            this.showApp();
        } else {
            this.showAuthError("Érvénytelen felhasználónév vagy jelszó.");
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('plantCare_currentUser');
        this.showAuth();
        document.getElementById('login-form').reset();
        document.getElementById('register-form').reset();
    }

    showAuthError(msg) {
        const err = document.getElementById('auth-error');
        err.textContent = msg;
        err.style.display = 'block';
    }

    clearAuthError() {
        document.getElementById('auth-error').style.display = 'none';
    }

    loadUserData() {
        if (!this.currentUser) return;

        const userPrefix = `plantCare_data_${this.currentUser.username}_`;

        this.plants = JSON.parse(localStorage.getItem(userPrefix + 'plants')) || [];
        this.settings = JSON.parse(localStorage.getItem(userPrefix + 'settings')) || {
            language: 'en',
            theme: 'light',
            notifications: {
                push: true,
                email: false,
                list: true
            },
            reminderTime: '09:00',
            dateFormat: 'en-US'
        };
        this.currentLanguage = this.settings.language;
    }

    savePlants() {
        if (!this.currentUser) return;
        const userPrefix = `plantCare_data_${this.currentUser.username}_`;
        localStorage.setItem(userPrefix + 'plants', JSON.stringify(this.plants));
    }

    saveSettings() {
        if (!this.currentUser) return;
        const userPrefix = `plantCare_data_${this.currentUser.username}_`;
        localStorage.setItem(userPrefix + 'settings', JSON.stringify(this.settings));
    }

    init() {
        this.applySettings();
        if (!this.listenersInitialized) {
            this.initEventListeners();
            this.listenersInitialized = true;
        }
        this.renderDashboard();
        this.renderPlants();
        this.updateStats();
    }

    applySettings() {
        document.documentElement.setAttribute('data-theme', this.settings.theme);

        const themeIcon = document.querySelector('.theme-toggle i');
        if (themeIcon) {
            themeIcon.className = this.settings.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        this.currentLanguage = this.settings.language;
        this.updateLanguage();
        if (document.getElementById('notify-push')) {
            document.getElementById('notify-push').checked = this.settings.notifications.push;
            document.getElementById('notify-email').checked = this.settings.notifications.email;
            document.getElementById('notify-list').checked = this.settings.notifications.list;
            document.getElementById('reminder-time').value = this.settings.reminderTime;
            document.getElementById('date-format').value = this.settings.dateFormat;
            document.getElementById('dark-mode').checked = this.settings.theme === 'dark';
        }
    }

    updateLanguage() {
        const lang = this.currentLanguage;
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            this.setTextByKey(element, key);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translation = this.getTranslation(key);
            if (translation && element.placeholder !== undefined) {
                element.placeholder = translation;
            }
        });
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const langBtn = document.getElementById(`lang-${lang}`);
        if (langBtn) langBtn.classList.add('active');
        const appTitle = document.getElementById('app-title');
        if (appTitle) {
            appTitle.textContent = this.translations[lang]?.app?.title || '🌿 PlantCare';
        }
        this.renderDashboard();
        this.renderPlants();
        this.updateStats();
    }

    setTextByKey(element, key) {
        const translation = this.getTranslation(key);
        if (translation && element.textContent !== undefined) {
            element.textContent = translation;
        }
    }

    getTranslation(key) {
        if (!key) return '';
        const keys = key.split('.');
        let translation = this.translations[this.currentLanguage];
        
        for (const k of keys) {
            if (translation && translation[k] !== undefined) {
                translation = translation[k];
            } else {
                return key;
            }
        }
        
        return translation || key;
    }

    initEventListeners() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.showSection(target);
  
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        document.getElementById('lang-en').addEventListener('click', () => {
            this.settings.language = 'en';
            this.currentLanguage = 'en';
            this.updateLanguage();
            this.saveSettings();
        });

        document.getElementById('lang-hu').addEventListener('click', () => {
            this.settings.language = 'hu';
            this.currentLanguage = 'hu';
            this.updateLanguage();
            this.saveSettings();
        });

        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.settings.theme = this.settings.theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', this.settings.theme);
            const icon = document.querySelector('.theme-toggle i');
            icon.className = this.settings.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            
            this.saveSettings();
        });

        document.getElementById('plant-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPlant();
        });

        document.getElementById('search-plants').addEventListener('input', (e) => {
            this.filterPlants(e.target.value);
        });

        document.getElementById('filter-status').addEventListener('change', (e) => {
            this.filterPlants(document.getElementById('search-plants').value, e.target.value);
        });

        document.getElementById('save-reminders').addEventListener('click', () => {
            this.saveReminderSettings();
        });

        document.getElementById('export-data').addEventListener('click', () => this.exportData());
        document.getElementById('import-data').addEventListener('click', () => this.importData());
        
        document.getElementById('clear-data').addEventListener('click', () => this.clearData());
        
        document.getElementById('date-format').addEventListener('change', (e) => {
            this.settings.dateFormat = e.target.value;
            this.saveSettings();
            this.renderDashboard();
            this.renderPlants();
        });
        
        document.getElementById('dark-mode').addEventListener('change', (e) => {
            this.settings.theme = e.target.checked ? 'dark' : 'light';
            this.applySettings();
            this.saveSettings();
        });

        document.querySelector('.close-modal').addEventListener('click', () => {
            this.closePlantModal();
        });

        window.addEventListener('click', (e) => {
            const modal = document.getElementById('plant-modal');
            if (e.target === modal) {
                this.closePlantModal();
            }
        });
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    addPlant() {
        const plant = {
            id: Date.now().toString(),
            name: document.getElementById('plant-name').value,
            type: document.getElementById('plant-type').value,
            image: document.getElementById('plant-image').value || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
            wateringFrequency: parseInt(document.getElementById('watering-frequency').value),
            fertilizingFrequency: parseInt(document.getElementById('fertilizing-frequency').value) || 0,
            lastWatered: document.getElementById('last-watered').value || new Date().toISOString().split('T')[0],
            lastFertilized: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString()
        };

        this.plants.push(plant);
        this.savePlants();
        document.getElementById('plant-form').reset();
        this.renderPlants();
        this.updateStats();
        this.showNotification(this.getTranslation('notifications.plantAdded'));
        this.showSection('plants');
    }

    renderPlants(filter = '', status = 'all') {
        const plantsList = document.getElementById('plants-list');
        const searchTerm = filter.toLowerCase();
        let filteredPlants = this.plants.filter(plant => {
            const matchesSearch = plant.name.toLowerCase().includes(searchTerm) ||
                                plant.type.toLowerCase().includes(searchTerm);
            
            if (status === 'all') return matchesSearch;
            if (status === 'needs-water') return matchesSearch && this.needsWatering(plant);
            if (status === 'healthy') return matchesSearch && !this.needsWatering(plant);
            
            return matchesSearch;
        });

        if (filteredPlants.length === 0) {
            plantsList.innerHTML = `
                <div class="no-plants">
                    <p>${this.getTranslation('plants.noPlants')}</p>
                </div>
            `;
            return;
        }

        plantsList.innerHTML = filteredPlants.map(plant => {
            const needsWater = this.needsWatering(plant);
            const nextWatering = this.calculateNextDate(plant.lastWatered, plant.wateringFrequency);
            
            return `
                <div class="plant-card" data-id="${plant.id}">
                    <img src="${plant.image}" alt="${plant.name}" class="plant-image">
                    <div class="plant-info">
                        <h3 class="plant-name">${plant.name}</h3>
                        <p class="plant-type">${this.getPlantTypeTranslation(plant.type)}</p>
                        <div class="plant-status">
                            <span>${this.formatDate(nextWatering)}</span>
                            <span class="status-indicator ${needsWater ? 'status-needs-water' : 'status-healthy'}">
                                ${needsWater ? this.getTranslation('plants.needsWater') : this.getTranslation('plants.healthy')}
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        document.querySelectorAll('.plant-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const plantId = card.getAttribute('data-id');
                this.showPlantDetails(plantId);
            });
        });
    }

    showPlantDetails(plantId) {
        const plant = this.plants.find(p => p.id === plantId);
        if (!plant) return;

        const nextWatering = this.calculateNextDate(plant.lastWatered, plant.wateringFrequency);
        const nextFertilizing = plant.fertilizingFrequency > 0 
            ? this.calculateNextDate(plant.lastFertilized, plant.fertilizingFrequency)
            : null;

        const modalContent = `
            <div class="plant-details">
                <img src="${plant.image}" alt="${plant.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
                <h3>${plant.name}</h3>
                <p><strong>${this.getTranslation('plantDetail.type')}:</strong> ${this.getPlantTypeTranslation(plant.type)}</p>
                <p><strong>${this.getTranslation('plantDetail.lastWatered')}:</strong> ${this.formatDate(plant.lastWatered)}</p>
                <p><strong>${this.getTranslation('plantDetail.nextWatering')}:</strong> ${this.formatDate(nextWatering)}</p>
                ${nextFertilizing ? `<p><strong>${this.getTranslation('plantDetail.nextFertilizing')}:</strong> ${this.formatDate(nextFertilizing)}</p>` : ''}
                <p><strong>${this.getTranslation('plantDetail.wateringFreq')}:</strong> ${plant.wateringFrequency} ${this.currentLanguage === 'en' ? 'days' : 'nap'}</p>
                ${plant.fertilizingFrequency > 0 ? `<p><strong>${this.getTranslation('plantDetail.fertilizingFreq')}:</strong> ${plant.fertilizingFrequency} ${this.currentLanguage === 'en' ? 'days' : 'nap'}</p>` : ''}
            </div>
        `;

        document.getElementById('modal-plant-details').innerHTML = modalContent;
        document.getElementById('plant-modal').style.display = 'flex';
        document.getElementById('water-plant-btn').onclick = () => this.waterPlant(plantId);
        document.getElementById('edit-plant-btn').onclick = () => this.editPlant(plantId);
        document.getElementById('delete-plant-btn').onclick = () => this.deletePlant(plantId);
        document.getElementById('water-plant-btn').textContent = this.getTranslation('plantDetail.water');
        document.getElementById('edit-plant-btn').textContent = this.getTranslation('plantDetail.edit');
        document.getElementById('delete-plant-btn').textContent = this.getTranslation('plantDetail.delete');
    }

    waterPlant(plantId) {
        const plant = this.plants.find(p => p.id === plantId);
        if (plant) {
            plant.lastWatered = new Date().toISOString().split('T')[0];
            this.savePlants();
            this.renderPlants();
            this.updateStats();
            this.closePlantModal();
            this.showNotification(this.getTranslation('notifications.plantWatered'));
        }
    }

    editPlant(plantId) {
        this.deletePlant(plantId);
        this.showSection('add-plant');
    }

    deletePlant(plantId) {
        if (confirm(this.getTranslation('plantDetail.deleteConfirm'))) {
            this.plants = this.plants.filter(p => p.id !== plantId);
            this.savePlants();
            this.renderPlants();
            this.updateStats();
            this.closePlantModal();
            this.showNotification(this.getTranslation('notifications.plantDeleted'));
        }
    }

    closePlantModal() {
        document.getElementById('plant-modal').style.display = 'none';
    }

    filterPlants(searchTerm = '', status = 'all') {
        this.renderPlants(searchTerm, status);
    }

    renderDashboard() {
        this.updateStats();
        this.renderUpcomingTasks();
    }

    updateStats() {
        const totalPlants = this.plants.length;
        const plantsNeedWater = this.plants.filter(plant => this.needsWatering(plant)).length;
        const plantsNeedFertilizer = this.plants.filter(plant => this.needsFertilizing(plant)).length;

        document.getElementById('total-plants').textContent = totalPlants;
        document.getElementById('plants-need-water').textContent = plantsNeedWater;
        document.getElementById('plants-need-fertilizer').textContent = plantsNeedFertilizer;
    }

    renderUpcomingTasks() {
        const taskList = document.getElementById('upcoming-list');
        const now = new Date();
        
        const upcomingTasks = [];
        
        this.plants.forEach(plant => {
            const nextWatering = this.calculateNextDate(plant.lastWatered, plant.wateringFrequency);
            const daysUntilWatering = Math.ceil((new Date(nextWatering) - now) / (1000 * 60 * 60 * 24));
            
            if (daysUntilWatering <= 7) {
                upcomingTasks.push({
                    plant: plant.name,
                    type: this.currentLanguage === 'en' ? 'Watering' : 'Öntözés',
                    date: nextWatering,
                    days: daysUntilWatering
                });
            }

            if (plant.fertilizingFrequency > 0) {
                const nextFertilizing = this.calculateNextDate(plant.lastFertilized, plant.fertilizingFrequency);
                const daysUntilFertilizing = Math.ceil((new Date(nextFertilizing) - now) / (1000 * 60 * 60 * 24));
                
                if (daysUntilFertilizing <= 7) {
                    upcomingTasks.push({
                        plant: plant.name,
                        type: this.currentLanguage === 'en' ? 'Fertilizing' : 'Tápoldatozás',
                        date: nextFertilizing,
                        days: daysUntilFertilizing
                    });
                }
            }
        });

        upcomingTasks.sort((a, b) => new Date(a.date) - new Date(b.date));

        if (upcomingTasks.length === 0) {
            taskList.innerHTML = '<div class="task-item">' + 
                (this.currentLanguage === 'en' ? 'No upcoming tasks' : 'Nincs közelgő feladat') + 
                '</div>';
            return;
        }

        taskList.innerHTML = upcomingTasks.map(task => `
            <div class="task-item">
                <div>
                    <span class="task-plant">${task.plant}</span>
                    <span class="task-type">${task.type}</span>
                </div>
                <div>
                    <span class="task-date">${this.formatDate(task.date)}</span>
                    <small>(${task.days} ${task.days === 1 ? 
                        (this.currentLanguage === 'en' ? 'day' : 'nap') : 
                        (this.currentLanguage === 'en' ? 'days' : 'nap')})</small>
                </div>
            </div>
        `).join('');
    }

    saveReminderSettings() {
        this.settings.notifications = {
            push: document.getElementById('notify-push').checked,
            email: document.getElementById('notify-email').checked,
            list: document.getElementById('notify-list').checked
        };
        this.settings.reminderTime = document.getElementById('reminder-time').value;
        
        this.saveSettings();
        this.showNotification(this.getTranslation('notifications.settingsSaved'));
    }

    exportData() {
        const data = {
            plants: this.plants,
            settings: this.settings,
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `plantcare-backup-${this.currentUser.username}-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    
                    if (data.plants && data.settings) {
                        this.plants = data.plants;
                        this.settings = data.settings;
                        this.savePlants();
                        this.saveSettings();
                        this.applySettings();
                        this.renderPlants();
                        this.updateStats();
                        this.showNotification(this.currentLanguage === 'en' ? 'Data imported successfully!' : 'Adatok sikeresen importálva!');
                    }
                } catch (error) {
                    alert(this.currentLanguage === 'en' ? 'Error importing data.' : 'Hiba az adatok importálásakor.');
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    }

    clearData() {
        if (confirm(this.getTranslation('settings.clearConfirm'))) {
            const userPrefix = `plantCare_data_${this.currentUser.username}_`;
            localStorage.removeItem(userPrefix + 'plants');
            localStorage.removeItem(userPrefix + 'settings');
            
            this.plants = [];
            this.settings = {
                language: 'en',
                theme: 'light',
                notifications: { push: true, email: false, list: true },
                reminderTime: '09:00',
                dateFormat: 'en-US'
            };
            this.applySettings();
            this.renderPlants();
            this.updateStats();
            this.showNotification(this.currentLanguage === 'en' ? 'All data cleared successfully!' : 'Minden adat sikeresen törölve!');
        }
    }

    showNotification(message) {
        const notification = document.getElementById('notification');
        const messageEl = document.getElementById('notification-message');
        
        messageEl.textContent = message;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }

    calculateNextDate(lastDate, frequency) {
        const date = new Date(lastDate);
        date.setDate(date.getDate() + frequency);
        return date.toISOString().split('T')[0];
    }

    needsWatering(plant) {
        const nextWatering = this.calculateNextDate(plant.lastWatered, plant.wateringFrequency);
        return new Date() >= new Date(nextWatering);
    }

    needsFertilizing(plant) {
        if (!plant.fertilizingFrequency || plant.fertilizingFrequency <= 0) return false;
        const nextFertilizing = this.calculateNextDate(plant.lastFertilized, plant.fertilizingFrequency);
        return new Date() >= new Date(nextFertilizing);
    }

    formatDate(dateString) {
        if (!dateString) return 'N/A';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString(this.settings.dateFormat, {
                year: 'numeric', month: 'short', day: 'numeric'
            });
        } catch (e) {
            return dateString;
        }
    }

    getPlantTypeTranslation(type) {
        const translations = this.translations[this.currentLanguage]?.addPlant;
        if (!translations) return type;
        switch(type) {
            case 'indoor': return translations.typeIndoor || type;
            case 'outdoor': return translations.typeOutdoor || type;
            case 'succulent': return translations.typeSucculent || type;
            case 'flower': return translations.typeFlower || type;
            default: return type;
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PlantCareApp();
});