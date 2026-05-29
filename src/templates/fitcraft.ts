/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeneratedProject } from '../types';

export const fitcraftTemplate: GeneratedProject = {
  metadata: {
    appName: "FitCraft",
    appPurpose: "Lightweight calorie tracker, workout logger, and hydration progress log.",
    targetUsers: "Fitness enthusiasts who want an offline tracking workspace.",
    creatorName: "Sarah Smith",
    creatorEmail: "sarah@example.com",
    primaryColor: "#10B981",
    secondaryColor: "#3B82F6",
    accentColor: "#EF4444",
    uiStyle: "Professional & Bold",
    languages: ["English", "Spanish"],
    selectedTheme: "dark",
    features: [
      { id: "1", title: "Daily Calorie Budget", description: "Log meals and trace against customized ceiling capacities.", icon: "Flame" },
      { id: "2", title: "Hydration Meter", description: "Track water consumption in fluid ounces or ml increments.", icon: "Droplet" },
      { id: "3", title: "Workout Routine Tracker", description: "Log cardio, weight, or yoga sessions with completion indicators.", icon: "Activity" },
      { id: "4", title: "Offline Storage Logs", description: "All telemetry logs are saved locally in standard localStorage.", icon: "ShieldCheck" }
    ]
  },
  files: {
    'app/index.html': `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FitCraft - Workout & Hydration Tracker</title>
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Chart.js CDN -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Lucide Icons CDN -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        brand: {
                            primary: '#10B981',
                            secondary: '#3B82F6',
                            accent: '#EF4444'
                        }
                    }
                }
            }
        }
    </script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
        body {
            font-family: 'Inter', sans-serif;
        }
        h1, h2, h3, h4 {
            font-family: 'Space Grotesk', sans-serif;
        }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col transition-colors duration-200">

    <!-- Header -->
    <header class="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div class="flex items-center space-x-3">
                <div class="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                    <i data-lucide="activity" class="w-6 h-6 animate-pulse"></i>
                </div>
                <span class="text-xl font-bold tracking-tight text-white" id="brand-name">FitCraft</span>
            </div>

            <!-- Language and Theme controls -->
            <div class="flex items-center space-x-3">
                <button id="lang-toggle" class="flex items-center space-x-1 px-3 h-9 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg cursor-pointer transition">
                    <i data-lucide="globe" class="w-3.5 h-3.5 mr-1"></i>
                    <span id="lang-text">Español</span>
                </button>
                <button id="theme-toggle" class="p-2 border border-slate-700 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 cursor-pointer">
                    <i id="theme-icon" data-lucide="sun" class="w-5 h-5"></i>
                </button>
            </div>
        </div>
    </header>

    <main class="flex-grow max-w-6xl w-full mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Left Panel: Log Activity -->
        <div class="lg:col-span-1 space-y-6">
            <!-- Calorie & Water Form -->
            <div class="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
                <h2 class="text-lg font-bold mb-4 text-emerald-400 flex items-center" id="lbl-calorie-title">
                    <i data-lucide="flame" class="w-5 h-5 mr-1.5 text-orange-500"></i> Calorie intake Log
                </h2>
                <form id="calorie-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1" id="lbl-food">Meal description</label>
                        <input type="text" id="food-input" required class="w-full h-11 px-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500 focus:outline-none text-sm text-slate-100" placeholder="e.g., Grilled Chicken Salad">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1" id="lbl-cals">Calories (kcal)</label>
                        <input type="number" id="cals-input" required min="1" max="5000" class="w-full h-11 px-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500 focus:outline-none text-sm text-slate-100" placeholder="350">
                    </div>
                    <button type="submit" class="w-full h-11 cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition flex items-center justify-center space-x-2">
                        <i data-lucide="plus" class="w-5 h-5"></i>
                        <span id="btn-add-food">Log Calories</span>
                    </button>
                </form>
            </div>

            <!-- Hydration Station Card -->
            <div class="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg relative overflow-hidden">
                <h2 class="text-lg font-bold mb-2 text-blue-400 flex items-center" id="lbl-water-title">
                    <i data-lucide="droplet" class="w-5 h-5 mr-1.5 text-blue-500"></i> Water consumption
                </h2>
                <p class="text-xs text-slate-400 mb-4" id="lbl-water-desc">Stay fit. Aim for 8 glasses (roughly 2L) daily!</p>
                <div class="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-850">
                    <div>
                        <span class="text-3xl font-black text-white" id="water-count">0</span>
                        <span class="text-xs text-slate-400 ml-1">/ 8 Glass(es)</span>
                    </div>
                    <button id="btn-add-glass" class="px-4 h-11 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl cursor-pointer transition flex items-center space-x-1.5 shadow-md shadow-blue-600/10">
                        <i data-lucide="plus" class="w-4 h-4"></i>
                        <span id="btn-drink">Drink</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- Right Panels: List of Exercises & Completion Statistics -->
        <div class="lg:col-span-2 space-y-6">
            
            <!-- Quick workout addition tracker -->
            <div class="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
                <h2 class="text-lg font-bold mb-4 text-emerald-400 flex items-center" id="lbl-workout-title">
                    <i data-lucide="award" class="w-5 h-5 mr-1.5 text-amber-500 animate-bounce"></i> Log Completed Workout
                </h2>
                <form id="workout-form" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input type="text" id="workout-desc" required class="sm:col-span-1 h-11 px-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500 focus:outline-none text-sm placeholder-slate-500 text-slate-100" placeholder="Cardio / Lifting name">
                    <input type="number" id="workout-mins" required min="1" class="h-11 px-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500 focus:outline-none text-sm placeholder-slate-500 text-slate-100" placeholder="Duration (mins)">
                    <button type="submit" class="h-11 cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition flex items-center justify-center space-x-1.5">
                        <i data-lucide="check" class="w-4 h-4"></i>
                        <span id="btn-add-workout">Add Workout</span>
                    </button>
                </form>
            </div>

            <!-- Combined Exercise Logs & Calorie Charts -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Activity Logs -->
                <div class="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                    <div>
                        <h3 class="text-base font-bold text-slate-200 mb-4 flex items-center justify-between border-b border-slate-800 pb-2">
                            <span id="lbl-feed-title">Today's Activity Feed</span>
                        </h3>
                        <div id="feed-container" class="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                            <!-- Populated list -->
                        </div>
                    </div>
                    <div class="pt-4 flex items-center justify-between border-t border-slate-800 mt-4">
                        <button id="btn-export" class="flex items-center space-x-1.5 px-3 h-9 bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-semibold rounded-lg border border-slate-700 cursor-pointer transition">
                            <i data-lucide="download" class="w-3.5 h-3.5"></i>
                            <span id="txt-export">Export</span>
                        </button>
                        <button id="btn-reset" class="px-3 h-9 bg-rose-950/20 border border-rose-900 hover:bg-rose-950/40 text-xs font-bold text-rose-400 rounded-lg cursor-pointer transition">
                            <span id="txt-reset">Clear Logs</span>
                        </button>
                    </div>
                </div>

                <!-- Live Circle Charts -->
                <div class="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
                    <h3 class="text-base font-bold text-slate-200 mb-1" id="lbl-chart-title">Progress Analysis</h3>
                    <p class="text-xs text-slate-400 mb-4" id="lbl-chart-desc">Your ratios analyzed in full.</p>
                    <div class="h-44 flex items-center justify-center">
                        <canvas id="fitness-chart" class="max-h-full"></canvas>
                    </div>
                </div>
            </div>

        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-slate-950 border-t border-slate-900 py-6 transition">
        <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <div id="footer-copyright">&copy; 2026 FitCraft. Local privacy guaranteed.</div>
            <div class="flex items-center space-x-2">
                <span id="footer-creator">Designed with passion by Sarah Smith</span>
                <span>&middot;</span>
                <a href="mailto:sarah@example.com" class="hover:text-emerald-400">sarah@example.com</a>
            </div>
        </div>
    </footer>

    <!-- App Engine -->
    <script>
        const dict = {
            en: {
                brand: "FitCraft",
                langToggle: "Español",
                valFood: "Meal description",
                valCals: "Calories (kcal)",
                lblFood: "Food description",
                lblCals: "Calories (kcal)",
                btnFood: "Log Calories",
                lblWaterTitle: "Water Intake Tracker",
                lblWaterDesc: "Stay fit. Aim for 8 glasses (roughly 2L) daily!",
                btnDrink: "Drink 1 glass",
                lblWorkoutTitle: "Log Completed Workout",
                workoutDesc: "Cardio / Lifting name",
                workoutMins: "Duration (mins)",
                btnWorkout: "Log Workout",
                feedTitle: "Today's Log Entries",
                btnExport: "Export JSON",
                btnClear: "Clear State",
                chartTitle: "Daily Performance Chart",
                chartDesc: "Visual proportion logs.",
                foodPlaceholder: "e.g., Grilled Chicken Salad",
                calsLabel: "Calorie log",
                workoutLabel: "Cardio log",
                emptyFeed: "No logs logged today. Add food, water, or workouts!",
                confirmClear: "Reset your local fitness data metrics?",
                alertSuccess: "System backup imported!",
                caloriesLabel: "Calories Logged",
                workoutsLabel: "Workouts Logged",
                glassesLabel: "Glasses Water",
                lblCaloriesLimit: "Limit Budget"
            },
            es: {
                brand: "FitCraft Fitness",
                langToggle: "English",
                valFood: "Descripción de la comida",
                valCals: "Calorías (kcal)",
                lblFood: "Nombre de la comida",
                lblCals: "Calorías (kcal)",
                btnFood: "Registrar Calorías",
                lblWaterTitle: "Consumo de Agua",
                lblWaterDesc: "Mantente en forma. ¡Apunta a 8 vasos diarios!",
                btnDrink: "Beber 1 vaso",
                lblWorkoutTitle: "Registrar Ejercicio Completado",
                workoutDesc: "Cardio / Pesas / Yoga",
                workoutMins: "Duración (min) / Reps",
                btnWorkout: "Grabar Rutina",
                feedTitle: "Panel de Actividad Reciente",
                btnExport: "Exportar JSON",
                btnClear: "Reiniciar Todo",
                chartTitle: "Gráfico de Rendimiento Diario",
                chartDesc: "Análisis proporcional del rendimiento.",
                foodPlaceholder: "Ej: Ensalada de Pollo a la Plancha",
                calsLabel: "Calorías",
                workoutLabel: "Ejercicio",
                emptyFeed: "Sin registros hoy. ¡Suma comida, agua o ejercicio!",
                confirmClear: "¿Eliminar todas las métricas de entrenamiento local?",
                alertSuccess: "¡Copia de seguridad cargada correctamente!",
                caloriesLabel: "Calorías ingeridas",
                workoutsLabel: "Minutos Ejercicio",
                glassesLabel: "Vasos de agua",
                lblCaloriesLimit: "Objetivo Diario"
            }
        };

        let state = {
            lang: 'en',
            theme: 'dark',
            items: [] // Logs: { id, type: 'food'|'water'|'workout', desc, value, time }
        };

        const elements = {
            brandName: document.getElementById('brand-name'),
            langToggle: document.getElementById('lang-toggle'),
            langText: document.getElementById('lang-text'),
            themeToggle: document.getElementById('theme-toggle'),
            themeIcon: document.getElementById('theme-icon'),
            
            calorieForm: document.getElementById('calorie-form'),
            foodInput: document.getElementById('food-input'),
            calsInput: document.getElementById('cals-input'),
            btnExport: document.getElementById('btn-export'),
            btnReset: document.getElementById('btn-reset'),
            
            waterCount: document.getElementById('water-count'),
            btnAddGlass: document.getElementById('btn-add-glass'),
            
            workoutForm: document.getElementById('workout-form'),
            workoutDesc: document.getElementById('workout-desc'),
            workoutMins: document.getElementById('workout-mins'),
            
            feedContainer: document.getElementById('feed-container'),
            fitnessChart: document.getElementById('fitness-chart'),

            // Translatable Labels
            lblCalorieTitle: document.getElementById('lbl-calorie-title'),
            lblFood: document.getElementById('lbl-food'),
            lblCals: document.getElementById('lbl-cals'),
            btnAddFood: document.getElementById('btn-add-food'),
            lblWaterTitle: document.getElementById('lbl-water-title'),
            lblWaterDesc: document.getElementById('lbl-water-desc'),
            btnDrink: document.getElementById('btn-drink'),
            lblWorkoutTitle: document.getElementById('lbl-workout-title'),
            btnWorkoutText: document.getElementById('btn-add-workout'),
            lblFeedTitle: document.getElementById('lbl-feed-title'),
            txtExport: document.getElementById('txt-export'),
            txtReset: document.getElementById('txt-reset'),
            lblChartTitle: document.getElementById('lbl-chart-title'),
            lblChartDesc: document.getElementById('lbl-chart-desc')
        };

        let chartInstance = null;

        function init() {
            const savedItems = localStorage.getItem('fitcraft_items');
            const savedLang = localStorage.getItem('fitcraft_lang');
            const savedTheme = localStorage.getItem('fitcraft_theme');

            if (savedItems) state.items = JSON.parse(savedItems);
            else {
                state.items = [
                    { id: '1', type: 'food', desc: 'Spinach Protein Shake', value: 240, time: Date.now() - 3600000 },
                    { id: '2', type: 'water', desc: 'Water Counter', value: 1, time: Date.now() - 1200000 },
                    { id: '3', type: 'workout', desc: 'HIIT Interval Sprints', value: 25, time: Date.now() }
                ];
                save();
            }

            if (savedLang) state.lang = savedLang;
            if (savedTheme) state.theme = savedTheme;

            applyTheme();
            applyLanguage();
            renderFeed();
            updateChart();
            lucide.createIcons();
        }

        function save() {
            localStorage.setItem('fitcraft_items', JSON.stringify(state.items));
        }

        function applyTheme() {
            if (state.theme === 'dark') {
                document.documentElement.classList.add('dark');
                elements.themeIcon.setAttribute('data-lucide', 'sun');
                document.body.className = "bg-slate-950 text-slate-100 min-h-screen flex flex-col";
            } else {
                document.documentElement.classList.remove('dark');
                elements.themeIcon.setAttribute('data-lucide', 'moon');
                document.body.className = "bg-slate-50 text-slate-900 min-h-screen flex flex-col";
            }
            lucide.createIcons();
            localStorage.setItem('fitcraft_theme', state.theme);
        }

        function applyLanguage() {
            const d = dict[state.lang];
            elements.brandName.innerText = d.brand;
            elements.langText.innerText = d.langToggle;
            
            elements.lblCalorieTitle.innerHTML = \`<i data-lucide="flame" class="w-5 h-5 mr-1.5 text-orange-500 animate-pulse"></i> \${d.lblCaloriesLimit}\`;
            elements.lblFood.innerText = d.lblFood;
            elements.lblCals.innerText = d.lblCals;
            elements.btnAddFood.innerHTML = \`<i data-lucide="plus" class="w-5 h-5"></i> \${d.btnFood}\`;
            
            elements.lblWaterTitle.innerHTML = \`<i data-lucide="droplet" class="w-5 h-5 mr-1.5 text-blue-400"></i> \${d.lblWaterTitle}\`;
            elements.lblWaterDesc.innerText = d.lblWaterDesc;
            elements.btnDrink.innerText = d.btnDrink;
            
            elements.lblWorkoutTitle.innerHTML = \`<i data-lucide="award" class="w-5 h-5 mr-1.5 text-amber-400 animate-bounce"></i> \${d.lblWorkoutTitle}\`;
            elements.workoutDesc.placeholder = d.workoutDesc;
            elements.workoutMins.placeholder = d.workoutMins;
            elements.btnWorkoutText.innerText = d.btnWorkout;
            
            elements.lblFeedTitle.innerText = d.feedTitle;
            elements.txtExport.innerText = d.btnExport;
            elements.txtReset.innerText = d.btnClear;
            
            elements.lblChartTitle.innerText = d.chartTitle;
            elements.lblChartDesc.innerText = d.chartDesc;
            
            elements.foodInput.placeholder = d.foodPlaceholder;

            localStorage.setItem('fitcraft_lang', state.lang);
            lucide.createIcons();
        }

        function renderFeed() {
            elements.feedContainer.innerHTML = '';
            const d = dict[state.lang];

            const waters = state.items.filter(i => i.type === 'water');
            elements.waterCount.innerText = waters.length;

            if (state.items.length === 0) {
                elements.feedContainer.innerHTML = \`<div class="text-xs text-slate-500 p-8 text-center italic">\${d.emptyFeed}</div>\`;
                return;
            }

            // Stagger sort latest first
            const sorted = [...state.items].sort((a,b) => b.time - a.time);

            sorted.forEach(item => {
                const icon = item.type === 'food' ? 'flame' : item.type === 'water' ? 'droplet' : 'dumbbell';
                const color = item.type === 'food' ? 'text-orange-500 bg-orange-500/10' : item.type === 'water' ? 'text-blue-500 bg-blue-500/10' : 'text-emerald-500 bg-emerald-500/10';
                const label = item.type === 'food' ? \`\${item.value} kcal\` : item.type === 'water' ? \`1 Glass\` : \`\${item.value} Mins\`;

                elements.feedContainer.innerHTML += \`
                    <div class="flex items-center justify-between p-3 bg-slate-900/60 dark:bg-slate-950 border border-slate-800 rounded-xl">
                        <div class="flex items-center space-x-3">
                            <div class="p-2 rounded-lg \${color}">
                                <i data-lucide="\${icon}" class="w-4 h-4"></i>
                            </div>
                            <div>
                                <div class="text-xs font-bold text-white leading-tight">\${htmlEscape(item.desc)}</div>
                                <div class="text-[10px] text-slate-500">\${new Date(item.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2.5">
                            <span class="text-xs font-black text-slate-300">\${label}</span>
                            <button onclick="itemDelete('\${item.id}')" class="text-rose-500 hover:text-rose-400 p-1 rounded hover:bg-slate-850 cursor-pointer transition">
                                <i data-lucide="x" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>
                    </div>
                \`;
            });
            lucide.createIcons();
        }

        function htmlEscape(str) {
            return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
        }

        window.itemDelete = function(id) {
            state.items = state.items.filter(i => i.id !== id);
            save();
            renderFeed();
            updateChart();
        };

        function updateChart() {
            const foodsSum = state.items.filter(i => i.type === 'food').reduce((sum, current) => sum + current.value, 0);
            const workoutSum = state.items.filter(i => i.type === 'workout').reduce((sum, current) => sum + current.value, 0);
            const waterGlasses = state.items.filter(i => i.type === 'water').length;

            const isDark = document.documentElement.classList.contains('dark');
            const d = dict[state.lang];

            if (chartInstance) chartInstance.destroy();

            const ctx = elements.fitnessChart.getContext('2d');
            
            chartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: [d.caloriesLabel, d.workoutsLabel, d.glassesLabel],
                    datasets: [{
                        label: d.brand,
                        data: [foodsSum, workoutSum * 10, waterGlasses * 100], // Normalized scale
                        backgroundColor: ['#EF4444', '#10B981', '#3B82F6'],
                        borderRadius: 8,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { display: false, grid: { display: false } },
                        x: { grid: { display: false }, ticks: { color: isDark ? '#94a3b8' : '#64748b', font: { family: 'Space Grotesk', size: 9 } } }
                    }
                }
            });
        }

        // Action Handlers
        elements.langToggle.addEventListener('click', () => {
            state.lang = state.lang === 'en' ? 'es' : 'en';
            applyLanguage();
            renderFeed();
            updateChart();
        });

        elements.themeToggle.addEventListener('click', () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            applyTheme();
            updateChart();
        });

        elements.calorieForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const desc = elements.foodInput.value.trim();
            const value = parseInt(elements.calsInput.value);
            if (!desc || isNaN(value)) return;

            state.items.push({
                id: 'it-' + Date.now().toString(36),
                type: 'food',
                desc,
                value,
                time: Date.now()
            });

            save();
            elements.foodInput.value = '';
            elements.calsInput.value = '';
            renderFeed();
            updateChart();
        });

        elements.btnAddGlass.addEventListener('click', () => {
            state.items.push({
                id: 'it-' + Date.now().toString(36),
                type: 'water',
                desc: state.lang === 'en' ? 'Water Consumption Log' : 'Registro de Hidratación',
                value: 1,
                time: Date.now()
            });
            save();
            renderFeed();
            updateChart();
        });

        elements.workoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const desc = elements.workoutDesc.value.trim();
            const mins = parseInt(elements.workoutMins.value);

            if (!desc || isNaN(mins)) return;

            state.items.push({
                id: 'it-' + Date.now().toString(36),
                type: 'workout',
                desc,
                value: mins,
                time: Date.now()
            });

            save();
            elements.workoutDesc.value = '';
            elements.workoutMins.value = '';
            renderFeed();
            updateChart();
        });

        elements.btnReset.addEventListener('click', () => {
            if (confirm(dict[state.lang].confirmClear)) {
                state.items = [];
                save();
                renderFeed();
                updateChart();
            }
        });

        elements.btnExport.addEventListener('click', () => {
            const strStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.items, null, 2));
            const dl = document.createElement('a');
            dl.setAttribute('href', strStr);
            dl.setAttribute('download', 'fitcraft_state_backup.json');
            dl.click();
        });

        window.addEventListener('DOMContentLoaded', init);
    </script>
</body>
</html>`,
    
    'app/manifest.json': `{
  "name": "FitCraft Fitness Tracker",
  "short_name": "FitCraft",
  "description": "Daily workout companion, calorie monitor, and water logger built to run everywhere offline.",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#090d16",
  "theme_color": "#10B981",
  "orientation": "portrait",
  "icons": [
    {
      "src": "./logo.svg",
      "mimeType": "image/svg+xml",
      "sizes": "any",
      "purpose": "any"
    }
  ]
}`,
    
    'app/service-worker.js': `const CACHE_NAME = 'fitcraft-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo.svg',
  'https://cdn.tailwindcss.com',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://unpkg.com/lucide@latest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});`,
    
    'app/logo.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect width="512" height="512" rx="128" fill="#10B981"/>
  <!-- Activity Wave Graphic -->
  <path d="M100 256 H180 L220 120 L270 380 L320 220 L350 256 H412" stroke="white" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    
    'website/index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FitCraft - Modern Gym & Active Tracker</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@300;400;550;600;750&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        h1, h2, h3, h4 { font-family: 'Space Grotesk', sans-serif; }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 antialiased font-medium">

    <!-- Navbar -->
    <header class="h-20 border-b border-slate-900 sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md">
        <div class="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
            <div class="flex items-center space-x-2.5">
                <div class="p-2.5 bg-emerald-500 text-slate-950 rounded-xl shadow-lg shadow-emerald-500/10">
                    <i data-lucide="activity" class="w-5 h-5"></i>
                </div>
                <span class="text-base font-extrabold text-white">FitCraft</span>
            </div>
            <a href="../app/index.html" class="px-5 h-10 border border-emerald-500 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 text-xs font-bold rounded-lg transition tracking-wide uppercase flex items-center space-x-1 cursor-pointer">
                <span>Start Training</span>
                <i data-lucide="zap" class="w-3.5 h-3.5"></i>
            </a>
        </div>
    </header>

    <!-- Hero -->
    <section class="max-w-6xl mx-auto px-6 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div class="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase border border-emerald-500/20">
                <i data-lucide="flame" class="w-3.5 h-3.5 text-orange-500"></i>
                <span>Complete Gym & Calorie Tracker App</span>
            </div>
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
                Take Control of <span class="text-emerald-400">Your Training</span> Logs
            </h1>
            <p class="text-slate-400 text-sm leading-relaxed max-w-lg mx-auto lg:mx-0">
                A modern client-side calorie recorder, workout log tracker, and hydration sync. Completely offline-capable, keeping personal metrics on local storage.
            </p>
            <div class="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <a href="../app/index.html" class="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 h-12.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition text-sm shadow-lg shadow-emerald-500/15 cursor-pointer">
                    <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                    <span>Open Launcher</span>
                </a>
                <a href="#features" class="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 h-12.5 border border-slate-800 hover:bg-slate-900/50 text-slate-300 font-bold rounded-xl text-xs transition">
                    <span>Explore Features</span>
                </a>
            </div>
        </div>
        
        <!-- Mockup -->
        <div class="lg:col-span-5 flex justify-center">
            <div class="w-full max-w-[320px] bg-slate-900 rounded-[50px] p-3.5 shadow-2xl border-4 border-slate-850">
                <div class="bg-slate-950 rounded-[36px] overflow-hidden aspect-[9/19] border border-slate-800/80 relative">
                    <iframe src="../app/index.html" class="w-full h-full border-y-0 select-none pointer-events-none opacity-90 scale-[1.01] origin-top"></iframe>
                </div>
            </div>
        </div>
    </section>

    <!-- Features -->
    <section id="features" class="bg-slate-900/40 border-y border-slate-900 py-24">
        <div class="max-w-6xl mx-auto px-6">
            <div class="max-w-2xl mx-auto text-center space-y-3 mb-16">
                <h2 class="text-2xl sm:text-3xl font-extrabold text-white">Full Feature Walkthrough</h2>
                <p class="text-xs text-slate-400">No telemetry leaks. Track everything safely inside local memory caches.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- 1 -->
                <div class="bg-slate-950/60 p-6 rounded-2xl border border-slate-900">
                    <div class="p-3 bg-red-500/10 text-red-400 rounded-xl w-fit mb-5">
                        <i data-lucide="flame" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-sm font-bold text-white mb-2">Daily Budgets</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">Enter calories for breakfasts, snacks and cardio plans to analyze nutritional ratios.</p>
                </div>
                <!-- 2 -->
                <div class="bg-slate-950/60 p-6 rounded-2xl border border-slate-900">
                    <div class="p-3 bg-blue-500/10 text-blue-400 rounded-xl w-fit mb-5">
                        <i data-lucide="droplet" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-sm font-bold text-white mb-2">Water Consumption Log</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">Hit drink glass triggers to track water ratios against customized daily hydration goals.</p>
                </div>
                <!-- 3 -->
                <div class="bg-slate-950/60 p-6 rounded-2xl border border-slate-900">
                    <div class="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit mb-5">
                        <i data-lucide="crown" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-sm font-bold text-white mb-2">Performance Charts</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">A live custom-designed bar graph monitors logged metrics in real time.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-950 text-slate-600 py-12 text-center text-xs">
        <p>&copy; 2026 FitCraft Studio. All rights reserved locally on client devices.</p>
    </footer>

    <script>
        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
        });
    </script>
</body>
</html>`,
    
    'website/logo.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect width="512" height="512" rx="128" fill="#10B981"/>
  <path d="M100 256 H180 L220 120 L270 380 L320 220 L350 256 H412" stroke="white" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    
    'README.md': `# FitCraft Fitness Planner PWA

FitCraft is a highly performant, server-free, client-side personal gym, hydration, and nutritional budget manager.

## Layout Configuration
- \`/app\` - Contains core localized app layout, PWA offline configurations, and SVG vector logos.
- \`/website\` - Immersive dark theme marketing page containing steps and previews.

## Code Settings
Requires standard offline localStorage tracking. Double-click any compiled item to study the inner loop!`,
    
    'DEPLOYMENT_GUIDE.md': `# Setup and Deploy Guide for FitCraft app

1. Commit your repository files to server spaces.
2. Activate your host space (e.g., GitHub Pages, Netlify, or Vercel).
3. Connect your link index directly to \`/website/index.html\` as root, and link Launcher icons directly to \`/app/index.html\`.`
  }
};
