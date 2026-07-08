// Sehat Companion - Weight Loss & Calorie Tracker Logic

// 1. Pakistani Food Calories Database
const FOOD_DATABASE = [
    { name: "Roti (Medium 7-inch)", keywords: ["roti", "chapati", "phulka"], calories: 120, unit: "1 piece" },
    { name: "Naan (Plain Medium)", keywords: ["naan", "nan"], calories: 260, unit: "1 piece" },
    { name: "Roghan Naan", keywords: ["roghani naan", "roghani"], calories: 380, unit: "1 piece" },
    { name: "Paratha (Plain)", keywords: ["paratha", "pratha"], calories: 290, unit: "1 piece" },
    { name: "Aloo Paratha", keywords: ["aloo paratha", "aloo pratha"], calories: 380, unit: "1 piece" },
    { name: "Chicken Biryani", keywords: ["biryani", "beryani"], calories: 450, unit: "1 plate (250g)" },
    { name: "Chicken Pulao", keywords: ["pulao", "plao"], calories: 400, unit: "1 plate (250g)" },
    { name: "Boiled Rice (Sada Chawal)", keywords: ["rice", "chawal", "boiled rice"], calories: 200, unit: "1 cup (cooked)" },
    { name: "Chicken Salan / Korma", keywords: ["korma", "chicken korma", "chicken salan", "chicken curry", "salan"], calories: 250, unit: "1 cup (150g)" },
    { name: "Chicken Karahi", keywords: ["karahi", "chicken karahi"], calories: 300, unit: "1 cup" },
    { name: "Daal Cooked (Lentils)", keywords: ["daal", "dal", "lentil"], calories: 160, unit: "1 cup" },
    { name: "Mixed Vegetable Salan", keywords: ["sabzi", "subzi", "vegetable salan", "mixed vegetable"], calories: 140, unit: "1 cup" },
    { name: "Aloo Gobi Salan", keywords: ["aloo gobi", "aloo gobhi"], calories: 160, unit: "1 cup" },
    { name: "Bhindi (Okra) Salan", keywords: ["bhindi", "okra"], calories: 150, unit: "1 cup" },
    { name: "Shami Kebab", keywords: ["shami kebab", "shami kabab", "shami", "kebab"], calories: 150, unit: "1 piece" },
    { name: "Seekh Kebab", keywords: ["seekh kebab", "seekh kabab", "seekh"], calories: 180, unit: "1 piece" },
    { name: "Anda Half Fry (Fried Egg)", keywords: ["half fry anda", "fried egg", "half fry egg", "anda fry", "fry egg"], calories: 120, unit: "1 egg" },
    { name: "Anda Boiled", keywords: ["boiled egg", "ubla hua anda", "boiled anda", "ubla anda", "egg", "anda"], calories: 78, unit: "1 egg" },
    { name: "Anda Omelette", keywords: ["omelette", "omlet", "amlet", "anda omelette"], calories: 120, unit: "1 egg" },
    { name: "Chai (Tea with milk & sugar)", keywords: ["chai", "tea", "meethi chai"], calories: 90, unit: "1 cup" },
    { name: "Doodh Patti Chai", keywords: ["doodh patti", "doodh-patti"], calories: 140, unit: "1 cup" },
    { name: "Chai (No Sugar / Feeka)", keywords: ["feeka chai", "chai no sugar", "green tea", "sabz chai"], calories: 45, unit: "1 cup" },
    { name: "Samosa", keywords: ["samosa", "smosa"], calories: 250, unit: "1 piece" },
    { name: "Pakora", keywords: ["pakora", "pkora", "pakoray"], calories: 45, unit: "1 piece" },
    { name: "Dahi Raita", keywords: ["raita", "rayta"], calories: 30, unit: "2 tbsp" },
    { name: "Fresh Salad", keywords: ["salad", "kheera", "cucumber"], calories: 30, unit: "1 bowl" },
    { name: "Dahi Yogurt (Sweet)", keywords: ["dahi sweet", "yogurt sweet", "meetha dahi"], calories: 160, unit: "1 cup" },
    { name: "Dahi Yogurt (Plain)", keywords: ["dahi plain", "sada dahi", "yogurt plain"], calories: 100, unit: "1 cup" },
    { name: "Apple (Saib)", keywords: ["apple", "saib"], calories: 95, unit: "1 medium" },
    { name: "Banana (Kela)", keywords: ["banana", "kela"], calories: 105, unit: "1 medium" },
    { name: "Milk (Doodh)", keywords: ["milk", "doodh"], calories: 150, unit: "1 glass" },
    { name: "Fruit Chaat", keywords: ["fruit chaat", "fruit chat"], calories: 180, unit: "1 cup" },
    { name: "Biscuit (Sooper/Gala)", keywords: ["biscuit", "cookie"], calories: 50, unit: "1 piece" },
    { name: "Rusk (Papa)", keywords: ["rusk", "papa", "papay"], calories: 60, unit: "1 piece" },
    { name: "Nihari", keywords: ["nihari", "nehari"], calories: 380, unit: "1 cup" },
    { name: "Haleem", keywords: ["haleem", "halim"], calories: 320, unit: "1 cup" }
];

// Mock preset meals details for Image Scanner
const SCANNER_PRESETS = {
    "biryani": {
        name: "Chicken Biryani (Plate)",
        calories: 550,
        components: [
            { name: "Basmati Rice (cooked)", portion: "1.5 cups", calories: 300 },
            { name: "Chicken Thigh Piece", portion: "1 piece (80g)", calories: 150 },
            { name: "Cooking Oil / Ghee", portion: "2 teaspoons", calories: 80 },
            { name: "Spices & Spreads", portion: "Portion size default", calories: 20 }
        ]
    },
    "roti-korma": {
        name: "Roti & Chicken Korma",
        calories: 400,
        components: [
            { name: "Tandoori Roti (Wheat)", portion: "1 medium piece", calories: 120 },
            { name: "Chicken Korma (Salan)", portion: "1 cup (150g)", calories: 250 },
            { name: "Cucumber Salad & Raita", portion: "1 small cup", calories: 30 }
        ]
    },
    "nashta": {
        name: "Traditional Egg & Paratha Breakfast",
        calories: 500,
        components: [
            { name: "Paratha (Cooked in Ghee)", portion: "1 small-medium", calories: 290 },
            { name: "Fried Egg (Anda fry)", portion: "1 egg", calories: 120 },
            { name: "Milk Tea (Chai with sugar)", portion: "1 cup", calories: 90 }
        ]
    }
};

// 2. Application State
let state = {
    profile: null, // User details
    todayLog: {
        date: "",
        food: [],
        water: 0
    },
    weeklyHistory: [], // Past 6 days of calorie data
    currentTheme: "dark",
    activeTab: "log-food",
    activeChart: "today",
    selectedScannerPreset: null,
    uploadedScannerFile: null,
    uploadedBase64: null, // base64 string of the uploaded food image
    geminiApiKey: ""      // Google Gemini API Key
};

// 3. Elements Selection
const elements = {
    // Theme and Reset
    themeToggle: document.getElementById("theme-toggle"),
    sunIcon: document.getElementById("sun-icon"),
    moonIcon: document.getElementById("moon-icon"),
    resetAppBtn: document.getElementById("reset-app"),
    
    // Onboarding Sections
    onboardingSection: document.getElementById("onboarding-section"),
    step1Content: document.getElementById("step-1-content"),
    step2Content: document.getElementById("step-2-content"),
    step3Content: document.getElementById("step-3-content"),
    stepIndicators: document.querySelectorAll(".step-indicator"),
    
    // Onboarding Form Inputs
    btnGotoStep2: document.getElementById("btn-goto-step2"),
    btnGotoStep3: document.getElementById("btn-goto-step3"),
    btnBackStep1: document.getElementById("btn-back-step1"),
    btnBackStep2: document.getElementById("btn-back-step2"),
    btnSubmitOnboarding: document.getElementById("btn-submit-onboarding"),
    
    inputAge: document.getElementById("input-age"),
    inputHeight: document.getElementById("input-height"),
    inputWeight: document.getElementById("input-weight"),
    inputTargetWeight: document.getElementById("input-target-weight"),
    inputRoutineBreakfast: document.getElementById("input-routine-breakfast"),
    inputRoutineLunch: document.getElementById("input-routine-lunch"),
    inputRoutineDinner: document.getElementById("input-routine-dinner"),
    inputRoutineWater: document.getElementById("input-routine-water"),
    waterDecBtn: document.getElementById("water-dec"),
    waterIncBtn: document.getElementById("water-inc"),
    inputActivity: document.getElementById("input-activity"),
    genderBtns: document.querySelectorAll(".gender-btn"),
    skinCards: document.querySelectorAll(".skin-card"),
    
    // Dashboard Sections
    dashboardSection: document.getElementById("dashboard-section"),
    avatarDisplay: document.getElementById("avatar-display"),
    userGreeting: document.getElementById("user-greeting"),
    userSkinType: document.getElementById("user-skin-type"),
    valCurrentW: document.getElementById("val-current-w"),
    valTargetW: document.getElementById("val-target-w"),
    weightProgressFill: document.getElementById("weight-progress-fill"),
    weightLossTotalNeeded: document.getElementById("weight-loss-total-needed"),
    
    valTdee: document.getElementById("val-tdee"),
    valTargetCalories: document.getElementById("val-target-calories"),
    valDuration: document.getElementById("val-duration"),
    
    routineCaloriesList: document.getElementById("routine-calories-list"),
    valCurrentRoutineTotal: document.getElementById("val-current-routine-total"),
    routineAnalysisAlert: document.getElementById("routine-analysis-alert"),
    
    // Accordion Recommendations
    dietBreakfastOptions: document.getElementById("diet-breakfast-options"),
    dietLunchOptions: document.getElementById("diet-lunch-options"),
    dietDinnerOptions: document.getElementById("diet-dinner-options"),
    dietSkinHydration: document.getElementById("diet-skin-hydration"),
    accordionHeaders: document.querySelectorAll(".accordion-header"),
    
    // Logging Tab Buttons
    tabBtns: document.querySelectorAll(".tab-btn"),
    tabLogFood: document.getElementById("tab-log-food"),
    tabScanner: document.getElementById("tab-scanner"),
    
    // Daily Tracker Log Food
    foodSearchInput: document.getElementById("food-search-input"),
    foodSearchResults: document.getElementById("food-search-results"),
    customFoodForm: document.getElementById("custom-food-form"),
    customFoodName: document.getElementById("custom-food-name"),
    customFoodCalories: document.getElementById("custom-food-calories"),
    todaysFoodList: document.getElementById("todays-food-list"),
    
    // Photo Scanner
    demoPicBtns: document.querySelectorAll(".demo-pic-btn"),
    imageDropzone: document.getElementById("image-dropzone"),
    imageUploadInput: document.getElementById("image-upload-input"),
    uploadPlaceholderContent: document.getElementById("upload-placeholder-content"),
    scannerPreviewContainer: document.getElementById("scanner-preview-container"),
    scannerImgPreview: document.getElementById("scanner-img-preview"),
    scannerLaser: document.getElementById("scanner-laser"),
    scanningOverlay: document.getElementById("scanning-overlay"),
    btnScanImage: document.getElementById("btn-scan-image"),
    scannerResult: document.getElementById("scanner-result"),
    scanDishName: document.getElementById("scan-dish-name"),
    scanComponentsList: document.getElementById("scan-components-list"),
    scanTotalCalories: document.getElementById("scan-total-calories"),
    btnAddScannedToLog: document.getElementById("btn-add-scanned-to-log"),
    inputApiKey: document.getElementById("input-api-key"),
    btnSaveKey: document.getElementById("btn-save-key"),
    apiKeyStatus: document.getElementById("api-key-status"),
    
    // Water
    valWaterDrunk: document.getElementById("val-water-drunk"),
    valWaterTarget: document.getElementById("val-water-target"),
    waterLevelVisual: document.getElementById("water-level-visual"),
    waterSkinStatusMsg: document.getElementById("water-skin-status-msg"),
    btnAddWater: document.getElementById("btn-add-water"),
    btnRemoveWater: document.getElementById("btn-remove-water"),
    
    // Charts
    chartTabBtns: document.querySelectorAll(".chart-tab-btn"),
    chartTodayContainer: document.getElementById("chart-today-container"),
    chartWeekContainer: document.getElementById("chart-week-container"),
    weeklyForecastText: document.getElementById("weekly-forecast-text")
};

// Global variables for Chart.js instances
let todayChartInstance = null;
let weeklyChartInstance = null;

// 4. Initialize Function
function init() {
    // Register Lucide Icons
    lucide.createIcons();
    
    // Load local storage
    const cachedProfile = localStorage.getItem("sehat_user_profile");
    const cachedLog = localStorage.getItem("sehat_today_log");
    const cachedTheme = localStorage.getItem("sehat_theme");
    const cachedHistory = localStorage.getItem("sehat_history");

    // Load Theme
    if (cachedTheme) {
        state.currentTheme = cachedTheme;
        document.documentElement.setAttribute("data-theme", state.currentTheme);
        updateThemeUI();
    }
    
    // Load User Profile
    if (cachedProfile) {
        state.profile = JSON.parse(cachedProfile);
        elements.onboardingSection.classList.add("hidden");
        elements.dashboardSection.classList.remove("hidden");
        elements.resetAppBtn.style.display = "inline-flex";
        
        // Initialize Daily Log
        const todayDateStr = getTodayDateString();
        if (cachedLog) {
            const parsedLog = JSON.parse(cachedLog);
            if (parsedLog.date === todayDateStr) {
                state.todayLog = parsedLog;
            } else {
                // It's a new day, archive the old one and reset todayLog
                archivePreviousLog(parsedLog);
                state.todayLog = {
                    date: todayDateStr,
                    food: [],
                    water: 0
                };
                saveTodayLog();
            }
        } else {
            state.todayLog = {
                date: todayDateStr,
                food: [],
                water: 0
            };
            saveTodayLog();
        }

        // Initialize Weekly History Logs
        if (cachedHistory) {
            state.weeklyHistory = JSON.parse(cachedHistory);
        } else {
            // Populate mock past 6 days history based on calorie target to look pretty
            generateMockHistory(state.profile.targetCalories);
        }
        
        // Populate Dashboard UI
        renderDashboard();
    } else {
        // Show Onboarding
        elements.onboardingSection.classList.remove("hidden");
        elements.dashboardSection.classList.add("hidden");
        elements.resetAppBtn.style.display = "none";
    }

    // Load Gemini API Key if saved
    const cachedApiKey = localStorage.getItem("sehat_gemini_api_key");
    if (cachedApiKey) {
        state.geminiApiKey = cachedApiKey;
        elements.inputApiKey.value = cachedApiKey;
        updateApiKeyUI(true);
    }

    setupEventListeners();
}

// 5. Event Listeners Setup
function setupEventListeners() {
    // Theme Toggle
    elements.themeToggle.addEventListener("click", () => {
        state.currentTheme = state.currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", state.currentTheme);
        localStorage.setItem("sehat_theme", state.currentTheme);
        updateThemeUI();
        // Redraw charts if visible to match light/dark styles
        if (state.profile) {
            renderCharts();
        }
    });

    // Reset App
    elements.resetAppBtn.addEventListener("click", () => {
        if (confirm("Kya aap apna saara data reset kar ke dubara onboarding shuru karna chahte hain?")) {
            localStorage.clear();
            state.profile = null;
            state.todayLog = { date: "", food: [], water: 0 };
            state.weeklyHistory = [];
            
            // Clean DOM inputs
            elements.inputAge.value = 25;
            elements.inputHeight.value = 162;
            elements.inputWeight.value = 75;
            elements.inputTargetWeight.value = 60;
            elements.inputRoutineWater.value = 5;
            
            // Switch back to Step 1 onboarding
            showOnboardingStep(1);
            elements.onboardingSection.classList.remove("hidden");
            elements.dashboardSection.classList.add("hidden");
            elements.resetAppBtn.style.display = "none";
        }
    });

    // Onboarding Step 1 -> Step 2
    elements.btnGotoStep2.addEventListener("click", () => {
        // Validation
        if (!elements.inputAge.value || !elements.inputHeight.value || !elements.inputWeight.value || !elements.inputTargetWeight.value) {
            alert("Meharbani farma kar tamam khana-puri (inputs) mukamal karein.");
            return;
        }
        showOnboardingStep(2);
    });

    // Onboarding Step 2 -> Step 3
    elements.btnGotoStep3.addEventListener("click", () => {
        if (!elements.inputRoutineBreakfast.value || !elements.inputRoutineLunch.value || !elements.inputRoutineDinner.value) {
            alert("Meharbani farma kar apna breakfast, lunch aur dinner routine likhein.");
            return;
        }
        showOnboardingStep(3);
    });

    // Onboarding Step Back buttons
    elements.btnBackStep1.addEventListener("click", () => showOnboardingStep(1));
    elements.btnBackStep2.addEventListener("click", () => showOnboardingStep(2));

    // Gender Selection buttons
    elements.genderBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            elements.genderBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });

    // Water counter in onboarding
    elements.waterDecBtn.addEventListener("click", () => {
        let val = parseInt(elements.inputRoutineWater.value);
        if (val > 1) elements.inputRoutineWater.value = val - 1;
    });
    elements.waterIncBtn.addEventListener("click", () => {
        let val = parseInt(elements.inputRoutineWater.value);
        if (val < 30) elements.inputRoutineWater.value = val + 1;
    });

    // Skin Selection cards
    elements.skinCards.forEach(card => {
        card.addEventListener("click", () => {
            elements.skinCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
        });
    });

    // Onboarding Submit
    elements.btnSubmitOnboarding.addEventListener("click", submitOnboarding);

    // Accordion recommendation items toggle
    elements.accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const isActive = item.classList.contains("active");
            
            // Close all items
            document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
            
            // Toggle clicked
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });

    // Dashboard Tracker Tab Switching
    elements.tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            elements.tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const tabName = btn.getAttribute("data-tab");
            state.activeTab = tabName;
            
            if (tabName === "log-food") {
                elements.tabLogFood.classList.remove("hidden");
                elements.tabScanner.classList.add("hidden");
            } else {
                elements.tabLogFood.classList.add("hidden");
                elements.tabScanner.classList.remove("hidden");
            }
        });
    });

    // Save API Key button
    elements.btnSaveKey.addEventListener("click", () => {
        const key = elements.inputApiKey.value.trim();
        if (key) {
            localStorage.setItem("sehat_gemini_api_key", key);
            state.geminiApiKey = key;
            updateApiKeyUI(true);
            alert("API Key save ho chuki hy! Ab aap real AI photo scanning use kar sakti hain.");
        } else {
            localStorage.removeItem("sehat_gemini_api_key");
            state.geminiApiKey = "";
            updateApiKeyUI(false);
            alert("API Key remove kar di gayi hy. Scanner demo mode me chale ga.");
        }
    });

    // Food logging Search Logic
    elements.foodSearchInput.addEventListener("input", handleFoodSearch);
    
    // Close search dropdown on click outside
    document.addEventListener("click", (e) => {
        if (!elements.foodSearchInput.contains(e.target) && !elements.foodSearchResults.contains(e.target)) {
            elements.foodSearchResults.classList.add("hidden");
        }
    });

    // Custom food manual log submission
    elements.customFoodForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = elements.customFoodName.value.trim();
        const calories = parseInt(elements.customFoodCalories.value);
        if (name && !isNaN(calories)) {
            addFoodItem(name, calories);
            elements.customFoodName.value = "";
            elements.customFoodCalories.value = "";
        }
    });

    // Water tracking buttons
    elements.btnAddWater.addEventListener("click", () => addWaterGlasses(1));
    elements.btnRemoveWater.addEventListener("click", () => addWaterGlasses(-1));

    // Preset Image Scanner buttons
    elements.demoPicBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const presetId = btn.getAttribute("data-food-preset");
            elements.demoPicBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            state.selectedScannerPreset = presetId;
            state.uploadedScannerFile = null;
            
            // Update preview image
            elements.uploadPlaceholderContent.classList.add("hidden");
            elements.scannerPreviewContainer.classList.remove("hidden");
            elements.scannerImgPreview.src = "";
            
            // Render a simulated visual thumbnail based on preset
            if (presetId === "biryani") {
                elements.scannerImgPreview.style.background = "linear-gradient(135deg, #f59e0b, #b45309)";
            } else if (presetId === "roti-korma") {
                elements.scannerImgPreview.style.background = "linear-gradient(135deg, #dc2626, #7f1d1d)";
            } else {
                elements.scannerImgPreview.style.background = "linear-gradient(135deg, #22c55e, #166534)";
            }
            
            elements.btnScanImage.disabled = false;
            elements.scannerResult.classList.add("hidden");
        });
    });

    // Dropzone upload logic
    elements.imageDropzone.addEventListener("click", () => {
        // Trigger hidden input click unless click came from preview image container itself
        elements.imageUploadInput.click();
    });

    elements.imageUploadInput.addEventListener("change", handleFileUpload);

    // AI Scanner Simulation Trigger
    elements.btnScanImage.addEventListener("click", simulateScannerAI);

    // Add scanned food items to daily log
    elements.btnAddScannedToLog.addEventListener("click", () => {
        const dishName = elements.scanDishName.innerText;
        const totalCal = parseInt(elements.scanTotalCalories.innerText);
        addFoodItem(dishName, totalCal);
        
        // Reset scanner tab visual
        elements.scannerResult.classList.add("hidden");
        elements.scannerPreviewContainer.classList.add("hidden");
        elements.uploadPlaceholderContent.classList.remove("hidden");
        elements.btnScanImage.disabled = true;
        elements.demoPicBtns.forEach(b => b.classList.remove("active"));
        
        // Switch tab to log-food so user sees the item added
        document.querySelector('[data-tab="log-food"]').click();
    });

    // Chart toggle buttons
    elements.chartTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            elements.chartTabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const chartType = btn.getAttribute("data-chart");
            state.activeChart = chartType;
            
            if (chartType === "today") {
                elements.chartTodayContainer.classList.remove("hidden");
                elements.chartWeekContainer.classList.add("hidden");
            } else {
                elements.chartTodayContainer.classList.add("hidden");
                elements.chartWeekContainer.classList.remove("hidden");
            }
        });
    });
}

// 6. UI Update Utilities
function updateThemeUI() {
    if (state.currentTheme === "dark") {
        elements.sunIcon.style.display = "inline-block";
        elements.moonIcon.style.display = "none";
    } else {
        elements.sunIcon.style.display = "none";
        elements.moonIcon.style.display = "inline-block";
    }
}

function showOnboardingStep(stepNum) {
    // Hide all steps
    elements.step1Content.classList.add("hidden");
    elements.step2Content.classList.add("hidden");
    elements.step3Content.classList.add("hidden");
    
    // Reset indicators active class
    elements.stepIndicators.forEach(ind => {
        const indStep = parseInt(ind.getAttribute("data-step"));
        if (indStep === stepNum) {
            ind.classList.add("active");
        } else if (indStep < stepNum) {
            ind.classList.add("active"); // keep preceding steps highlighted too
        } else {
            ind.classList.remove("active");
        }
    });

    // Show selected step content
    if (stepNum === 1) elements.step1Content.classList.remove("hidden");
    else if (stepNum === 2) elements.step2Content.classList.remove("hidden");
    else if (stepNum === 3) elements.step3Content.classList.remove("hidden");
}

// 7. Onboarding Submission & Calculation Logic
function submitOnboarding() {
    // Gather details
    const gender = document.querySelector(".gender-btn.active").getAttribute("data-gender");
    const age = parseInt(elements.inputAge.value);
    const height = parseFloat(elements.inputHeight.value);
    const weight = parseFloat(elements.inputWeight.value);
    const targetWeight = parseFloat(elements.inputTargetWeight.value);
    const routineB = elements.inputRoutineBreakfast.value.trim();
    const routineL = elements.inputRoutineLunch.value.trim();
    const routineD = elements.inputRoutineDinner.value.trim();
    const initialWater = parseInt(elements.inputRoutineWater.value);
    const activity = elements.inputActivity.value;
    const skin = document.querySelector(".skin-card.active").getAttribute("data-skin");

    // Validations
    if (isNaN(age) || isNaN(height) || isNaN(weight) || isNaN(targetWeight)) {
        alert("Saaf maloomat faraham karein.");
        return;
    }

    // 7.1 Calculate BMR (Mifflin-St Jeor)
    let bmr = 0;
    if (gender === "female") {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    }

    // 7.2 Calculate TDEE
    let activityMultiplier = 1.2; // default sedentary
    if (activity === "lightly-active") activityMultiplier = 1.375;
    else if (activity === "moderately-active") activityMultiplier = 1.55;
    else if (activity === "very-active") activityMultiplier = 1.725;

    const tdee = Math.round(bmr * activityMultiplier);

    // 7.3 Target Calories
    // For healthy weight loss, we recommend a 500 kcal deficit (minimum 1200 kcal for female, 1500 for male)
    let targetCalories = tdee - 500;
    const minCalories = (gender === "female") ? 1200 : 1500;
    if (targetCalories < minCalories) {
        targetCalories = minCalories;
    }

    // 7.4 Duration Calculation
    // 500 kcal deficit per day ~= 3500 kcal deficit per week ~= 0.45 kg loss per week ~= 1.8 kg per month
    const weightToLose = weight - targetWeight;
    let durationMonths = 0;
    if (weightToLose > 0) {
        durationMonths = Math.max(0.5, Math.round((weightToLose / 1.8) * 10) / 10);
    } else if (weightToLose < 0) {
        // Weight gain
        durationMonths = Math.max(0.5, Math.round((Math.abs(weightToLose) / 1.8) * 10) / 10);
        targetCalories = tdee + 500; // Calorie surplus
    }

    // 7.5 Parse daily routine food text to estimate calories
    const routineAnalysis = parseRoutineFood(routineB, routineL, routineD);

    // Set Profile
    state.profile = {
        gender,
        age,
        height,
        weight,
        targetWeight,
        routineBreakfast: routineB,
        routineLunch: routineL,
        routineDinner: routineD,
        initialWater,
        activityLevel: activity,
        skinType: skin,
        bmr: Math.round(bmr),
        tdee,
        targetCalories,
        durationMonths,
        routineCalories: routineAnalysis.totalCalories,
        routineBreakdown: routineAnalysis.breakdown
    };

    // Save profile to local storage
    localStorage.setItem("sehat_user_profile", JSON.stringify(state.profile));

    // Initialize Daily Tracker Log
    const todayDateStr = getTodayDateString();
    state.todayLog = {
        date: todayDateStr,
        food: [],
        water: 0
    };
    saveTodayLog();

    // Generate Weekly History Mock Data based on calories
    generateMockHistory(state.profile.targetCalories);

    // Hide onboarding and display dashboard
    elements.onboardingSection.classList.add("hidden");
    elements.dashboardSection.classList.remove("hidden");
    elements.resetAppBtn.style.display = "inline-flex";

    // Populate dashboard items
    renderDashboard();
}

// 8. Custom Food Routine Text Calorie Parser
function parseRoutineFood(breakfastStr, lunchStr, dinnerStr) {
    const breakdown = [];
    let totalCalories = 0;

    const parseSection = (mealName, text) => {
        const cleanText = text.toLowerCase();
        let sectionTotal = 0;
        const matchedItems = [];

        // Check each database item against the input string
        FOOD_DATABASE.forEach(item => {
            item.keywords.forEach(keyword => {
                const keywordIndex = cleanText.indexOf(keyword);
                if (keywordIndex !== -1) {
                    // Estimate portion sizes - check if there's a number preceding the keyword
                    let quantity = 1;
                    const substringBefore = cleanText.substring(Math.max(0, keywordIndex - 10), keywordIndex).trim();
                    const numberMatches = substringBefore.match(/(\d+\.?\d*)/);
                    if (numberMatches) {
                        quantity = parseFloat(numberMatches[0]);
                    } else if (substringBefore.includes("half") || substringBefore.includes("adha")) {
                        quantity = 0.5;
                    } else if (substringBefore.includes("do") || substringBefore.includes("two")) {
                        quantity = 2;
                    } else if (substringBefore.includes("teen") || substringBefore.includes("three")) {
                        quantity = 3;
                    }

                    // Avoid double counting same keyword triggers
                    if (!matchedItems.some(matched => matched.name === item.name)) {
                        const calculatedCal = Math.round(item.calories * quantity);
                        matchedItems.push({
                            name: item.name,
                            portion: `${quantity} ${item.unit || 'serving'}`,
                            calories: calculatedCal
                        });
                        sectionTotal += calculatedCal;
                    }
                }
            });
        });

        // Default item if text is entered but nothing matched
        if (matchedItems.length === 0 && text.trim().length > 5) {
            const calculatedCal = 250; // generic meal average
            matchedItems.push({
                name: "Custom Food (Unmatched portion)",
                portion: "1 standard serving",
                calories: calculatedCal
            });
            sectionTotal += calculatedCal;
        }

        totalCalories += sectionTotal;
        breakdown.push({
            meal: mealName,
            items: matchedItems,
            total: sectionTotal
        });
    };

    parseSection("Breakfast", breakfastStr);
    parseSection("Lunch", lunchStr);
    parseSection("Dinner", dinnerStr);

    return {
        totalCalories,
        breakdown
    };
}

// 9. Dashboard Rendering & Data Population
function renderDashboard() {
    if (!state.profile) return;

    const p = state.profile;
    
    // Greeting & profile card elements
    elements.avatarDisplay.innerText = p.gender === "female" ? "F" : "M";
    elements.userGreeting.innerText = `${p.gender === "female" ? "Khaatoon" : "Sahib"}'s Diet Plan`;
    elements.userSkinType.innerText = `${capitalizeFirst(p.skinType)} Skin (Jild)`;
    
    // Set skin indicator icon color depending on skin type selection
    if (p.skinType === "dry") {
        elements.userSkinType.className = "badge dry-skin-badge";
    } else if (p.skinType === "oily") {
        elements.userSkinType.className = "badge oily-skin-badge";
    } else {
        elements.userSkinType.className = "badge normal-skin-badge";
    }

    elements.valCurrentW.innerText = `${p.weight} kg`;
    elements.valTargetW.innerText = `${p.targetWeight} kg`;

    // Progress Bar Calculation
    const weightToLose = p.weight - p.targetWeight;
    if (weightToLose > 0) {
        // Weight loss
        const weightProgressPercent = Math.min(100, Math.max(10, Math.round(((p.weight - p.weight) / weightToLose) * 100))); // Just layout styling
        elements.weightProgressFill.style.width = `45%`; // Default display placeholder progress
        elements.weightLossTotalNeeded.innerText = `Hadaf tak pohnchnay ke liye ${weightToLose} kg wazan kam karna hoga.`;
    } else if (weightToLose < 0) {
        // Weight gain
        elements.weightProgressFill.style.width = `45%`;
        elements.weightLossTotalNeeded.innerText = `Target wazan hasil karne ke liye ${Math.abs(weightToLose)} kg gain karna hoga.`;
    } else {
        elements.weightProgressFill.style.width = `100%`;
        elements.weightLossTotalNeeded.innerText = `Aap apne target wazan par pohnch chuke hain! Boht aala!`;
    }

    elements.valTdee.innerText = `${formatNumber(p.tdee)} kcal`;
    elements.valTargetCalories.innerText = `${formatNumber(p.targetCalories)} kcal`;
    
    if (weightToLose === 0) {
        elements.valDuration.innerText = "0 Months";
    } else {
        elements.valDuration.innerText = `${p.durationMonths} Months (${Math.round(p.durationMonths * 30)} Din)`;
    }

    // Populate Current routine calories analysis list
    elements.routineCaloriesList.innerHTML = "";
    p.routineBreakdown.forEach(section => {
        section.items.forEach(item => {
            const row = document.createElement("div");
            row.className = "calorie-item-row";
            row.innerHTML = `
                <div>
                    <span class="label-meal">${section.meal}</span>
                    <span>${item.name} (${item.portion})</span>
                </div>
                <strong>${item.calories} kcal</strong>
            `;
            elements.routineCaloriesList.appendChild(row);
        });
    });

    elements.valCurrentRoutineTotal.innerText = `${formatNumber(p.routineCalories)} kcal`;

    // Routine analysis alerts comparison
    const difference = p.routineCalories - p.targetCalories;
    const alertBox = elements.routineAnalysisAlert;
    if (difference > 0) {
        alertBox.className = "alert-box danger";
        alertBox.innerHTML = `<i data-lucide="alert-triangle"></i> Aap apni purani routine me target calories se <strong>${difference} kcal</strong> zyada kha rahi hain. Wazan kam karne ke liye isay control karna zaroori hai.`;
    } else if (difference < 0) {
        alertBox.className = "alert-box success";
        alertBox.innerHTML = `<i data-lucide="check-circle2"></i> Aapka purana routine limit ke andar hai. Weight loss targeted timeline me asani se achieve ho sakay ga!`;
    } else {
        alertBox.className = "alert-box success";
        alertBox.innerHTML = `<i data-lucide="check-circle2"></i> Aapka purana khana target calories ke bilkul barabar hai!`;
    }

    // Generate Dynamic Pakistani Diet Plan recommendations
    generateDietRecommendations(p.targetCalories, p.skinType);

    // Populate Water Target based on Skin type
    let waterTargetGlasses = 8;
    if (p.skinType === "dry") {
        waterTargetGlasses = 12;
        elements.waterSkinStatusMsg.innerText = "Dry skin ke liye extra moisture aur 12 glass pani zaroori hai! Snacks me 5 badam zaroor khaen.";
    } else if (p.skinType === "oily") {
        waterTargetGlasses = 8;
        elements.waterSkinStatusMsg.innerText = "8 glass pani maintain rakhain. Chepchi jild (acne) se bachnay ke liye oil aur pakoray kam khaen.";
    } else if (p.skinType === "sensitive") {
        waterTargetGlasses = 10;
        elements.waterSkinStatusMsg.innerText = "Hydration level 10 glasses rakhain. Cucumber salad aur antixodiants sensitive skin ko glow dete hain.";
    } else {
        waterTargetGlasses = 8;
        elements.waterSkinStatusMsg.innerText = "8 glass pani health aur natural skin texture barkrar rakhnay ke liye munasib hy.";
    }

    elements.valWaterTarget.innerText = waterTargetGlasses;
    elements.valWaterDrunk.innerText = state.todayLog.water;
    
    // Update water glass visual wave height
    const waterPercent = Math.min(100, (state.todayLog.water / waterTargetGlasses) * 100);
    elements.waterLevelVisual.style.height = `${waterPercent}%`;

    // Render Logged food items
    renderLoggedFoods();

    // Render Charts
    renderCharts();

    // Recreate Lucide icons for any dynamic elements added
    lucide.createIcons();
}

// 10. Healthy Pakistani diet recommendation generator
function generateDietRecommendations(targetKcal, skinType) {
    // We break down recommended intake: Breakfast (25%), Lunch (35%), Dinner (30%), Snacks/Tea (10%)
    const breakfastBudget = Math.round(targetKcal * 0.25);
    const lunchBudget = Math.round(targetKcal * 0.35);
    const dinnerBudget = Math.round(targetKcal * 0.30);
    const snackBudget = Math.round(targetKcal * 0.10);

    // Breakfast Recommendations
    elements.dietBreakfastOptions.innerHTML = `
        <div class="diet-budget-badge">${breakfastBudget} kcal Budget</div>
        <ul class="diet-options-list">
            <li><strong>Option 1 (Egg & Toast):</strong> 1 Ubla Anda (78 kcal) + 2 slices Bran Bread (120 kcal) + 1 cup Feeka Green Tea (45 kcal). <strong class="text-teal">Total: 243 kcal</strong></li>
            <li><strong>Option 2 (Healthy Roti):</strong> 1 small Roti (100 kcal) + 1 Egg Omelette cooked in 1 tsp oil with onions/green chillies (140 kcal). <strong class="text-teal">Total: 240 kcal</strong></li>
            <li><strong>Option 3 (Oats):</strong> 1 bowl Oats with skimmed milk and half banana. <strong class="text-teal">Total: ~230 kcal</strong></li>
        </ul>
    `;

    // Lunch Recommendations
    elements.dietLunchOptions.innerHTML = `
        <div class="diet-budget-badge">${lunchBudget} kcal Budget</div>
        <ul class="diet-options-list">
            <li><strong>Option 1 (Daal Chawal):</strong> 1 cup Boiled Basmati Rice (200 kcal) + 1 cup cooked Yellow Daal (160 kcal) + 1 bowl Fresh green Salad with cucumber (30 kcal) + 2 tbsp Raita (30 kcal). <strong class="text-teal">Total: 420 kcal</strong></li>
            <li><strong>Option 2 (Roti Salan):</strong> 1 medium Wheat Roti (120 kcal) + 1 cup Mixed Vegetable/Bhindi Salan (140 kcal) + Shami Kebab cooked with spray oil (150 kcal). <strong class="text-teal">Total: 410 kcal</strong></li>
            <li><strong>Option 3 (Pulao Special):</strong> 1 plate healthy Chicken Pulao (350 kcal) + Cucumber Salad (30 kcal). <strong class="text-teal">Total: 380 kcal</strong></li>
        </ul>
    `;

    // Dinner Recommendations
    elements.dietDinnerOptions.innerHTML = `
        <div class="diet-budget-badge">${dinnerBudget} kcal Budget</div>
        <ul class="diet-options-list">
            <li><strong>Option 1 (Light Salan):</strong> 1 small Wheat Roti (100 kcal) + 1 cup Aloo Gobi or Tinda Salan (160 kcal) + Cucumber/Yogurt Raita (30 kcal). <strong class="text-teal">Total: 290 kcal</strong></li>
            <li><strong>Option 2 (Protein Focus):</strong> 150g Grilled/Steamed Chicken Breast (220 kcal) + 1 cup Steamed Carrots & Broccoli (60 kcal) + Mint Chutney. <strong class="text-teal">Total: 280 kcal</strong></li>
            <li><strong>Option 3 (Kebab wrap):</strong> 2 Shami Kebabs (300 kcal) wrapped in raw lettuce leaves with tomatoes. <strong class="text-teal">Total: 300 kcal</strong></li>
        </ul>
    `;

    // Skin Hydration Option (Pre-filled + Customized skin care snack tips)
    let skinTips = "";
    if (skinType === "dry") {
        skinTips = `
            <p><strong>Khushk Jild (Dry Skin) Care Plan:</strong></p>
            <ul class="diet-options-list">
                <li>Rozana kam az kam 12 glass (3 liters) pani zaroor pein.</li>
                <li>Healthy Fats shamil karein: Daily snack me 5 almonds (badam) aur 1 walnut (akhrot) khayein.</li>
                <li>Dopehr me Salad ke sath 1 chammach Extra Virgin Olive Oil use karein.</li>
                <li>Avoid extra dry roasted items like roasted chana without water.</li>
            </ul>
        `;
    } else if (skinType === "oily") {
        skinTips = `
            <p><strong>Chepchi Jild (Oily Skin) Care Plan:</strong></p>
            <ul class="diet-options-list">
                <li>Daily 8 glass pani target poora karein taake toxins release hon.</li>
                <li>Fried foods (samosa, pakora, oily parathas) se parhez karein, ye acne banatay hain.</li>
                <li>Snack me 1 cup Green tea or Sabz chai pein bina cheeni ke.</li>
                <li>Khorak me citrus fruits (orange, lemon water) ka istemal zaroor karein.</li>
            </ul>
        `;
    } else if (skinType === "sensitive") {
        skinTips = `
            <p><strong>Hasaas Jild (Sensitive Skin) Care Plan:</strong></p>
            <ul class="diet-options-list">
                <li>Daily hydration minimum 10 glasses rakhein.</li>
                <li>Boht zyada spicy/masalah-daar Pakistani khano (like nihari, karahi) se parhez karein.</li>
                <li>Antioxidants zaroor len: Cucumber (Kheera) salad khorak me shamil karein.</li>
                <li>Green tea me thora sa Honey shamil kar ke peena skin ke liye faida-mand hy.</li>
            </ul>
        `;
    } else {
        skinTips = `
            <p><strong>Normal Skin Care Plan:</strong></p>
            <ul class="diet-options-list">
                <li>Daily 8 glasses pani maintain rakhain.</li>
                <li>Balanced diet len jisme carbohydrates, protein aur fats munasib hon.</li>
                <li>Fresh season fruits (like apple or banana) daily snack me shamil karein.</li>
            </ul>
        `;
    }

    elements.dietSkinHydration.innerHTML = `
        <div class="diet-budget-badge">${snackBudget} kcal Snack Budget</div>
        ${skinTips}
    `;
}

// 11. Daily Tracker Functions (Logging Food & Water)
function handleFoodSearch() {
    const query = elements.foodSearchInput.value.toLowerCase().trim();
    if (query.length < 2) {
        elements.foodSearchResults.classList.add("hidden");
        return;
    }

    const filtered = FOOD_DATABASE.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.keywords.some(kw => kw.includes(query))
    );

    if (filtered.length === 0) {
        elements.foodSearchResults.innerHTML = `<div class="search-item text-muted">Koi matching Pakistani food nahi mila.</div>`;
    } else {
        elements.foodSearchResults.innerHTML = "";
        filtered.slice(0, 5).forEach(item => {
            const row = document.createElement("div");
            row.className = "search-item";
            row.innerHTML = `
                <span>${item.name} (${item.unit || '1 serving'})</span>
                <span class="cal-val">+${item.calories} kcal</span>
            `;
            row.addEventListener("click", () => {
                addFoodItem(item.name, item.calories);
                elements.foodSearchInput.value = "";
                elements.foodSearchResults.classList.add("hidden");
            });
            elements.foodSearchResults.appendChild(row);
        });
    }

    elements.foodSearchResults.classList.remove("hidden");
}

function addFoodItem(name, calories) {
    const newItem = {
        id: Date.now().toString(),
        name,
        calories,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    state.todayLog.food.push(newItem);
    saveTodayLog();
    renderLoggedFoods();
    renderCharts();
}

function deleteFoodItem(id) {
    state.todayLog.food = state.todayLog.food.filter(item => item.id !== id);
    saveTodayLog();
    renderLoggedFoods();
    renderCharts();
}

function renderLoggedFoods() {
    elements.todaysFoodList.innerHTML = "";
    if (state.todayLog.food.length === 0) {
        elements.todaysFoodList.innerHTML = `<li class="logged-item text-muted text-center" style="display:block; text-align:center;">Aj koi khana log nahi kiya gaya.</li>`;
        return;
    }

    state.todayLog.food.forEach(item => {
        const li = document.createElement("li");
        li.className = "logged-item";
        li.innerHTML = `
            <div class="food-info">
                <strong>${item.name}</strong>
                <span style="font-size:0.75rem; color:var(--text-muted);">${item.timestamp}</span>
            </div>
            <div style="display:flex; align-items:center;">
                <span class="item-cal">${item.calories} kcal</span>
                <button class="btn-remove-item" onclick="event.stopPropagation(); removeFoodCallback('${item.id}')" title="Delete">
                    <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
                </button>
            </div>
        `;
        elements.todaysFoodList.appendChild(li);
    });
    
    // Refresh icons inside dynamically appended code
    lucide.createIcons();
}

// Window scope callback to avoid inline modular issues with dynamic delete buttons
window.removeFoodCallback = function(id) {
    deleteFoodItem(id);
};

// Water Glasses tracking logic
function addWaterGlasses(num) {
    const target = parseInt(elements.valWaterTarget.innerText);
    let current = state.todayLog.water;
    
    current = Math.max(0, current + num);
    state.todayLog.water = current;
    
    // Save state
    saveTodayLog();
    elements.valWaterDrunk.innerText = current;

    // Visual wave level height update
    const waterPercent = Math.min(100, (current / target) * 100);
    elements.waterLevelVisual.style.height = `${waterPercent}%`;
}

// Save Daily logs to local storage
function saveTodayLog() {
    localStorage.setItem("sehat_today_log", JSON.stringify(state.todayLog));
}

// Archive previous logged days and append to history database
function archivePreviousLog(oldLog) {
    const historyEntry = {
        date: oldLog.date,
        caloriesConsumed: oldLog.food.reduce((sum, item) => sum + item.calories, 0),
        waterGlasses: oldLog.water
    };

    let history = [];
    const cachedHistory = localStorage.getItem("sehat_history");
    if (cachedHistory) {
        history = JSON.parse(cachedHistory);
    }
    
    // Check if duplicate entry exists for safety, else push
    if (!history.some(entry => entry.date === historyEntry.date)) {
        history.push(historyEntry);
        // keep history size compact to past 15 days
        if (history.length > 15) {
            history.shift();
        }
        localStorage.setItem("sehat_history", JSON.stringify(history));
        state.weeklyHistory = history;
    }
}

// Generate Mock history past 6 days to populate weekly progress chart beautifully at start
function generateMockHistory(targetKcal) {
    const list = [];
    const dateOpts = { month: 'short', day: 'numeric' };
    
    for (let i = 6; i > 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateLabel = d.toLocaleDateString('en-US', dateOpts);
        
        // Randomly simulate calories around target (some days higher, some lower)
        const variance = Math.floor(Math.random() * 400) - 200; // -200 to +200
        const mockCal = targetKcal + variance;
        const mockWater = Math.floor(Math.random() * 5) + 6; // 6 to 10 glasses

        list.push({
            date: dateLabel,
            caloriesConsumed: mockCal,
            waterGlasses: mockWater
        });
    }

    state.weeklyHistory = list;
    localStorage.setItem("sehat_history", JSON.stringify(list));
}

// 12. Food Photo Calorie Scanner simulation
function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    state.uploadedScannerFile = file;
    state.selectedScannerPreset = null;
    elements.demoPicBtns.forEach(b => b.classList.remove("active"));

    // Render image preview
    const reader = new FileReader();
    reader.onload = function(event) {
        elements.uploadPlaceholderContent.classList.add("hidden");
        elements.scannerPreviewContainer.classList.remove("hidden");
        elements.scannerImgPreview.src = event.target.result;
        elements.scannerImgPreview.style.background = "none";
        
        // Save base64 string (strip prefix)
        const base64Parts = event.target.result.split(",");
        state.uploadedBase64 = base64Parts[1];
        
        elements.btnScanImage.disabled = false;
        elements.scannerResult.classList.add("hidden");
    };
    reader.readAsDataURL(file);
}

async function simulateScannerAI() {
    elements.btnScanImage.disabled = true;
    elements.scannerLaser.style.display = "block";
    elements.scanningOverlay.style.display = "flex";
    
    // Check if API Key exists
    const apiKey = localStorage.getItem("sehat_gemini_api_key") || "";
    
    // If key is present and we have a custom uploaded image
    if (apiKey && state.uploadedBase64 && !state.selectedScannerPreset) {
        try {
            // Call Gemini API
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: "You are Sehat AI, a professional dietitian. Analyze this food image. Estimate its portion size, ingredient list, and total calorie content. Respond ONLY with a valid, clean JSON object matching this schema, without any markdown formatting (like ```json): {\"name\": \"Dish Name\", \"calories\": 450, \"components\": [{\"name\": \"Ingredient 1\", \"portion\": \"1 cup\", \"calories\": 150}]}"
                                },
                                {
                                    inlineData: {
                                        mimeType: state.uploadedScannerFile.type || "image/jpeg",
                                        data: state.uploadedBase64
                                    }
                                }
                            ]
                        }
                    ],
                    generationConfig: {
                        responseMimeType: "application/json"
                    }
                })
            });

            if (!response.ok) {
                throw new Error("API call failed");
            }

            const data = await response.json();
            const textResponse = data.candidates[0].content.parts[0].text;
            
            // Parse JSON response
            const scanData = JSON.parse(textResponse);
            
            // Render results
            renderScanResults(scanData);
            
        } catch (error) {
            console.error(error);
            alert("Gemini AI API call failed. Falling back to offline scanner. Make sure your API key is correct and active.");
            // Fallback to local offline scanner
            runOfflineScanner();
        } finally {
            elements.scannerLaser.style.display = "none";
            elements.scanningOverlay.style.display = "none";
            elements.btnScanImage.disabled = false;
        }
    } else {
        // Fallback to offline scanner (either preset or mock file scan)
        setTimeout(() => {
            elements.scannerLaser.style.display = "none";
            elements.scanningOverlay.style.display = "none";
            elements.btnScanImage.disabled = false;
            
            runOfflineScanner();
        }, 2000);
    }
}

function runOfflineScanner() {
    let scanData = null;
    if (state.selectedScannerPreset) {
        scanData = SCANNER_PRESETS[state.selectedScannerPreset];
    } else if (state.uploadedScannerFile) {
        const fileNameLower = state.uploadedScannerFile.name.toLowerCase();
        if (fileNameLower.includes("biryani") || fileNameLower.includes("rice")) {
            scanData = SCANNER_PRESETS["biryani"];
        } else if (fileNameLower.includes("roti") || fileNameLower.includes("korma") || fileNameLower.includes("salan")) {
            scanData = SCANNER_PRESETS["roti-korma"];
        } else if (fileNameLower.includes("egg") || fileNameLower.includes("paratha") || fileNameLower.includes("breakfast") || fileNameLower.includes("nashta")) {
            scanData = SCANNER_PRESETS["nashta"];
        } else {
            scanData = {
                name: "Custom Food (Analyzed Bowl - Mock)",
                calories: 340,
                components: [
                    { name: "Wheat Roti / Carb Portion", portion: "1 serving", calories: 120 },
                    { name: "Pakistani Salan (Chicken/Vegetable)", portion: "1 small cup", calories: 180 },
                    { name: "Cooking Oil Traces", portion: "1 teaspoon", calories: 40 }
                ]
            };
        }
    } else {
        return;
    }

    renderScanResults(scanData);
}

function renderScanResults(scanData) {
    elements.scanDishName.innerText = scanData.name;
    elements.scanTotalCalories.innerText = `${scanData.calories} kcal`;

    elements.scanComponentsList.innerHTML = "";
    scanData.components.forEach(comp => {
        const li = document.createElement("li");
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.padding = "0.25rem 0";
        li.style.borderBottom = "1px dotted rgba(255, 255, 255, 0.05)";
        li.innerHTML = `
            <span>${comp.name} (${comp.portion})</span>
            <span class="text-teal">${comp.calories} kcal</span>
        `;
        elements.scanComponentsList.appendChild(li);
    });

    elements.scannerResult.classList.remove("hidden");
}

function updateApiKeyUI(saved) {
    if (saved) {
        elements.apiKeyStatus.innerHTML = `<i data-lucide="check-circle-2" style="width:12px; height:12px; display:inline-block; vertical-align:middle; color:var(--accent-emerald); margin-right: 2px;"></i> API Key saved! Live AI scanning is active.`;
        elements.apiKeyStatus.style.color = "var(--accent-emerald)";
    } else {
        elements.apiKeyStatus.innerHTML = `<i data-lucide="help-circle" style="width:12px; height:12px; display:inline-block; vertical-align:middle; margin-right: 2px;"></i> API key enter kar ke save karein taake actual AI image scanning enable ho sakay.`;
        elements.apiKeyStatus.style.color = "var(--text-muted)";
    }
    lucide.createIcons();
}

// 13. Progress charts rendering using Chart.js
function renderCharts() {
    if (!state.profile) return;

    const targetKcal = state.profile.targetCalories;
    const eatenKcal = state.todayLog.food.reduce((sum, item) => sum + item.calories, 0);
    const isDark = state.currentTheme === "dark";
    const textThemeColor = isDark ? "#94a3b8" : "#475569";
    const gridThemeColor = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.06)";

    // 13.1 Today's Doughnut Chart
    if (todayChartInstance) {
        todayChartInstance.destroy();
    }

    const todayCtx = document.getElementById("todayCalorieChart").getContext("2d");
    
    // Calorie status conditions
    let remaining = targetKcal - eatenKcal;
    let chartData = [];
    let chartLabels = [];
    let chartColors = [];

    if (remaining >= 0) {
        chartData = [eatenKcal, remaining];
        chartLabels = ["Eaten Calories", "Remaining Budget"];
        chartColors = ["#14b8a6", isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)"];
    } else {
        // Calorie target exceeded
        chartData = [targetKcal, Math.abs(remaining)];
        chartLabels = ["Allowed Target", "Surplus (Exceeded)"];
        chartColors = ["#10b981", "#f43f5e"];
    }

    todayChartInstance = new Chart(todayCtx, {
        type: 'doughnut',
        data: {
            labels: chartLabels,
            datasets: [{
                data: chartData,
                backgroundColor: chartColors,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textThemeColor,
                        font: { family: 'Inter', size: 11 }
                    }
                },
                tooltip: {
                    enabled: true
                }
            }
        }
    });

    // Write centered text in doughnut hole (manually drawing or overlay style)
    // For cleaner code, we can overlay text via HTML if needed, but drawing on canvas is fine.
    
    // 13.2 Weekly Progress Line Chart
    if (weeklyChartInstance) {
        weeklyChartInstance.destroy();
    }

    const weeklyCtx = document.getElementById("weeklyCalorieChart").getContext("2d");
    
    // Prepare history labels (days of week) and values
    const labels = state.weeklyHistory.map(entry => entry.date);
    const dataVals = state.weeklyHistory.map(entry => entry.caloriesConsumed);

    // Append today's dynamic logs into the line chart end to keep it live
    const dateOpts = { month: 'short', day: 'numeric' };
    const todayLabel = new Date().toLocaleDateString('en-US', dateOpts);
    labels.push(todayLabel);
    dataVals.push(eatenKcal);

    // Draw weekly trend lines comparing against target budget
    weeklyChartInstance = new Chart(weeklyCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Consumed calories (kcal)',
                    data: dataVals,
                    borderColor: '#14b8a6',
                    backgroundColor: 'rgba(20, 184, 166, 0.1)',
                    fill: true,
                    tension: 0.35,
                    borderWidth: 3,
                    pointRadius: 4,
                    pointBackgroundColor: '#14b8a6'
                },
                {
                    label: 'Daily Calorie Limit',
                    data: Array(labels.length).fill(targetKcal),
                    borderColor: '#f59e0b',
                    borderWidth: 1.5,
                    borderDash: [5, 5],
                    fill: false,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: textThemeColor,
                        font: { family: 'Inter', size: 11 }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridThemeColor
                    },
                    ticks: {
                        color: textThemeColor,
                        font: { size: 10 }
                    }
                },
                y: {
                    grid: {
                        color: gridThemeColor
                    },
                    ticks: {
                        color: textThemeColor,
                        font: { size: 10 }
                    }
                }
            }
        }
    });

    // Update weekly summary text logic based on current performance
    updateWeeklySummaryText(eatenKcal, targetKcal);
}

function updateWeeklySummaryText(eatenKcal, targetKcal) {
    const forecastBox = elements.weeklyForecastText;
    const difference = eatenKcal - targetKcal;
    
    // Average past 6 days + today calories
    const totalVals = state.weeklyHistory.map(entry => entry.caloriesConsumed);
    totalVals.push(eatenKcal);
    const averageConsumed = Math.round(totalVals.reduce((a,b) => a+b, 0) / totalVals.length);

    const averageDeficit = state.profile.tdee - averageConsumed;
    
    if (averageDeficit > 0) {
        // Weight loss forecasted
        // 7700 calories deficit ~= 1kg weight loss
        const weeklyWeightLossKg = Math.round(((averageDeficit * 7) / 7700) * 100) / 100;
        forecastBox.innerHTML = `Pichle hafte ki average routine ke mutabiq aapne target calories maintain kiye hain. Is hafte aapka wazan mazeed taqreeban <strong class="text-emerald">${weeklyWeightLossKg} kg</strong> kam hoga!`;
    } else if (averageDeficit < 0) {
        // Calorie surplus forecasted
        const weeklyWeightGainKg = Math.round(((Math.abs(averageDeficit) * 7) / 7700) * 100) / 100;
        forecastBox.innerHTML = `Pichle hafte ki calorie budget average limit se upar rahi hy. Agar yehi trend rha to aap is hafte taqreeban <strong class="text-rose">${weeklyWeightGainKg} kg</strong> gain kar sakti hain. Khorak par control karein.`;
    } else {
        forecastBox.innerHTML = `Aapki calorie intake tdee ke bilkul barabar hy. Aapka wazan isi level par maintain rahay ga.`;
    }
}

// 14. Helper Functions
function getTodayDateString() {
    const d = new Date();
    return d.toISOString().split('T')[0]; // Format: YYYY-MM-DD
}

function capitalizeFirst(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Run setup when DOM is fully loaded
window.addEventListener("DOMContentLoaded", init);
