/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeneratedProject } from '../types';

export const taskflowTemplate: GeneratedProject = {
  metadata: {
    appName: "TaskFlow",
    appPurpose: "Simple task management and productivity tracking for students and professionals.",
    targetUsers: "Students and professionals wanting to optimize their daily workload.",
    creatorName: "John Doe",
    creatorEmail: "john@example.com",
    primaryColor: "#3B82F6",
    secondaryColor: "#10B981",
    accentColor: "#F59E0B",
    uiStyle: "Clean & Modern",
    languages: ["English", "Bangla"],
    selectedTheme: "dual",
    features: [
      { id: "1", title: "Smart Priority Sorting", description: "Categorize tasks by High, Medium, or Low urgency.", icon: "CheckSquare" },
      { id: "2", title: "Productivity Insights", description: "Real-time task completion statistics with visual counters.", icon: "BarChart3" },
      { id: "3", title: "Dual-Language Translation", description: "Seamless switching between English and Bangla.", icon: "Globe" },
      { id: "4", title: "Local Offline Storage", description: "Fully operable without internet connectivity.", icon: "Database" }
    ]
  },
  files: {
    'app/index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TaskFlow - Productivity App</title>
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
                            primary: '#3B82F6',
                            secondary: '#10B981',
                            accent: '#F59E0B'
                        }
                    }
                }
            }
        }
    </script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        body {
            font-family: 'Inter', sans-serif;
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 6px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 3px;
        }
        .dark ::-webkit-scrollbar-thumb {
            background: #475569;
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-800 min-h-screen flex flex-col transition-colors duration-200">

    <!-- Header Navigation -->
    <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-200 shadow-sm">
        <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div class="flex items-center space-x-3">
                <div class="p-2 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg">
                    <i data-lucide="check-square" class="w-6 h-6"></i>
                </div>
                <span class="text-xl font-bold tracking-tight text-slate-900 dark:text-white" id="brand-name">TaskFlow</span>
            </div>

            <!-- Controls (Language + Theme) -->
            <div class="flex items-center space-x-4">
                <!-- Translation Toggle -->
                <button id="lang-toggle" class="flex items-center space-x-1 px-3 h-9 text-sm font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition cursor-pointer">
                    <i data-lucide="globe" class="w-4 h-4 mr-1"></i>
                    <span id="lang-text">Bangla</span>
                </button>

                <!-- Theme Toggle -->
                <button id="theme-toggle" class="p-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer">
                    <i id="theme-icon" data-lucide="moon" class="w-5 h-5"></i>
                </button>
            </div>
        </div>
    </header>

    <main class="flex-grow max-w-6xl w-full mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Left Side: Add Form & Stats -->
        <div class="lg:col-span-1 space-y-6">
            <!-- Add Task Form -->
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors duration-200">
                <h2 class="text-lg font-semibold mb-4 text-slate-900 dark:text-white" id="form-title">Create New Task</h2>
                
                <form id="task-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1" id="lbl-task-title">Task Title</label>
                        <input type="text" id="task-input-title" required class="w-full h-11 px-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm transition" placeholder="e.g., Study for Exams">
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1" id="lbl-task-priority">Priority</label>
                            <select id="task-input-priority" class="w-full h-11 px-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none text-sm text-slate-900 dark:text-white transition">
                                <option value="High" id="opt-high">🔴 High</option>
                                <option value="Medium" id="opt-medium" selected>🟡 Medium</option>
                                <option value="Low" id="opt-low">🟢 Low</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1" id="lbl-task-category">Category</label>
                            <select id="task-input-category" class="w-full h-11 px-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none text-sm text-slate-900 dark:text-white transition">
                                <option value="Work" id="opt-work">💼 Work</option>
                                <option value="Personal" id="opt-personal">🏠 Personal</option>
                                <option value="Shopping" id="opt-shopping">🛒 Shopping</option>
                                <option value="Education" id="opt-edu">📚 Education</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1" id="lbl-task-desc">Description</label>
                        <textarea id="task-input-desc" rows="3" class="w-full p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm transition" placeholder="Short description of the task..."></textarea>
                    </div>

                    <button type="submit" class="w-full h-11 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition flex items-center justify-center space-x-2 shadow-sm">
                        <i data-lucide="plus" class="w-5 h-5"></i>
                        <span id="btn-add-task">Add Task</span>
                    </button>
                </form>
            </div>

            <!-- Productivity Stats Panel -->
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors duration-200">
                <h3 class="text-lg font-semibold mb-2 text-slate-900 dark:text-white" id="stats-title">Progress Charts</h3>
                <div class="h-48 flex items-center justify-center">
                    <canvas id="stats-chart" class="max-h-full"></canvas>
                </div>
                <div class="grid grid-cols-2 gap-4 mt-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div class="text-center">
                        <div class="text-2xl font-bold text-slate-900 dark:text-white" id="count-total">0</div>
                        <div class="text-xs text-slate-400 mt-0.5" id="lbl-total">Total Tasks</div>
                    </div>
                    <div class="text-center border-l border-slate-200 dark:border-slate-700">
                        <div class="text-2xl font-bold text-emerald-500" id="count-completed">0</div>
                        <div class="text-xs text-slate-400 mt-0.5" id="lbl-completed">Completed</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Side: Task List, Search, Tools -->
        <div class="lg:col-span-2 space-y-6">
            
            <!-- Filter & Tools Toolbar -->
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-200">
                <!-- Search Input -->
                <div class="relative flex-grow">
                    <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                    <input type="text" id="search-input" class="w-full h-10 pl-9 pr-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none" placeholder="Search tasks...">
                </div>

                <!-- Fast Filter Controls -->
                <div class="flex items-center space-x-2 overflow-x-auto min-w-[210px]">
                    <select id="filter-category" class="h-10 px-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300">
                        <option value="all" id="filter-all-cat">All Categories</option>
                        <option value="Work">💼 Work</option>
                        <option value="Personal">🏠 Personal</option>
                        <option value="Shopping">🛒 Shopping</option>
                        <option value="Education">📚 Education</option>
                    </select>

                    <select id="filter-status" class="h-10 px-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300">
                        <option value="all" id="filter-all-status">All Statuses</option>
                        <option value="pending" id="filter-pending">Pending</option>
                        <option value="completed" id="filter-complete">Completed</option>
                    </select>
                </div>
            </div>

            <!-- Active Task Containers -->
            <div id="tasks-container" class="space-y-3 min-h-[300px]">
                <!-- Loaders or empty states populate here -->
            </div>

            <!-- Bottom utility actions: data sync -->
            <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div class="flex items-center space-x-2">
                    <button id="btn-export" class="flex items-center space-x-1.5 px-3 h-10 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 cursor-pointer">
                        <i data-lucide="download" class="w-3.5 h-3.5"></i>
                        <span id="txt-export">Export Backup</span>
                    </button>
                    <label id="btn-import-lbl" class="flex items-center space-x-1.5 px-3 h-10 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 cursor-pointer">
                        <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                        <span id="txt-import">Import Backup</span>
                        <input type="file" id="btn-import-file" class="hidden" accept=".json">
                    </label>
                </div>
                
                <button id="btn-reset" class="px-3 h-10 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 font-semibold rounded-lg flex items-center space-x-1 mr-1 transition border border-rose-100 dark:border-rose-950/40 cursor-pointer">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    <span id="txt-reset">Reset Dashboard</span>
                </button>
            </div>

        </div>
    </main>

    <!-- Footer Information -->
    <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 transition-colors duration-200">
        <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <div id="footer-copyright">&copy; 2026 TaskFlow. All rights stored locally.</div>
            <div class="flex items-center space-x-2">
                <span id="footer-creator">Designed for offline productivity by John Doe</span>
                <span>&middot;</span>
                <a href="mailto:john@example.com" class="hover:text-blue-500 font-medium">john@example.com</a>
            </div>
        </div>
    </footer>

    <!-- App Engine JavaScript -->
    <script>
        // Language dictionaries
        const dict = {
            en: {
                brand: "TaskFlow",
                langToggle: "বাংলা",
                formTitle: "Create New Task",
                lblTitle: "Task Title",
                lblPriority: "Priority",
                lblCategory: "Category",
                lblDesc: "Description",
                btnAdd: "Add Task",
                statsTitle: "Progress Charts",
                totalTasks: "Total Tasks",
                completedTasks: "Completed",
                searchPlaceholder: "Search tasks...",
                allCat: "All Categories",
                allStatus: "All Statuses",
                pending: "Pending",
                complete: "Completed",
                export: "Export Backup",
                import: "Import Backup",
                reset: "Reset Dashboard",
                copyright: "© 2026 TaskFlow. All rights stored locally.",
                creator: "Designed for offline productivity by John Doe",
                priorityHigh: "🔴 High",
                priorityMedium: "🟡 Medium",
                priorityLow: "🟢 Low",
                categoryWork: "💼 Work",
                categoryPersonal: "🏠 Personal",
                categoryShopping: "🛒 Shopping",
                categoryEdu: "📚 Education",
                placeholderTitle: "e.g., Study for Exams",
                placeholderDesc: "Short description of the task...",
                noTasks: "No tasks found! Create one on the left to start your day.",
                confirmReset: "Are you sure you want to delete all local tasks?"
            },
            bn: {
                brand: "টাস্কফ্লো",
                langToggle: "English",
                formTitle: "নতুন কাজ তৈরি করুন",
                lblTitle: "কাজের শিরোনাম",
                lblPriority: "অগ্রাধিকার",
                lblCategory: "ক্যাটাগরি",
                lblDesc: "বর্ণনা",
                btnAdd: "কাজ যুক্ত করুন",
                statsTitle: "অগ্রগতির চার্ট",
                totalTasks: "মোট কাজ",
                completedTasks: "সম্পন্ন হয়েছে",
                searchPlaceholder: "কাজ খুঁজুন...",
                allCat: "সব ক্যাটাগরি",
                allStatus: "সব অবস্থা",
                pending: "চলতি কাজ",
                complete: "সম্পন্ন কাজ",
                export: "ব্যাকআপ রপ্তানি",
                import: "ব্যাকআপ আমদানি",
                reset: "ড্যাশবোর্ড রিসেট",
                copyright: "© ২০২৬ টাস্কফ্লো। সকল তথ্য স্থানীয় ডিভাইসে সংরক্ষিত।",
                creator: "সহজ অফলাইন কাজের জন্য জন ডো দ্বারা তৈরি",
                priorityHigh: "🔴 জরুরি",
                priorityMedium: "🟡 মাঝারি",
                priorityLow: "🟢 নিচে",
                categoryWork: "💼 চাকরি",
                categoryPersonal: "🏠 ব্যক্তিগত",
                categoryShopping: "🛒 কেনাকাটা",
                categoryEdu: "📚 শিক্ষা",
                placeholderTitle: "যেমন: পড়াশোনা করা",
                placeholderDesc: "কাজের সংক্ষিপ্ত বিবরণ লিখুন...",
                noTasks: "কোনো কাজ পাওয়া যায়নি! শুরু করতে বামে একটি নতুন কাজ তৈরি করুন।",
                confirmReset: "আপনি কি নিশ্চিত যে সমস্ত কাজ মুছে ফেলতে চান?"
            }
        };

        // State Manager
        let state = {
            lang: 'en',
            theme: 'light',
            tasks: []
        };

        // DOM elements
        const elements = {
            langToggle: document.getElementById('lang-toggle'),
            langText: document.getElementById('lang-text'),
            themeToggle: document.getElementById('theme-toggle'),
            themeIcon: document.getElementById('theme-icon'),
            taskForm: document.getElementById('task-form'),
            taskTitle: document.getElementById('task-input-title'),
            taskPriority: document.getElementById('task-input-priority'),
            taskCategory: document.getElementById('task-input-category'),
            taskDesc: document.getElementById('task-input-desc'),
            tasksContainer: document.getElementById('tasks-container'),
            searchInput: document.getElementById('search-input'),
            filterCategory: document.getElementById('filter-category'),
            filterStatus: document.getElementById('filter-status'),
            btnExport: document.getElementById('btn-export'),
            btnImportFile: document.getElementById('btn-import-file'),
            btnReset: document.getElementById('btn-reset'),
            
            // Text boxes for translation
            brandName: document.getElementById('brand-name'),
            formTitle: document.getElementById('form-title'),
            lblTaskTitle: document.getElementById('lbl-task-title'),
            lblTaskPriority: document.getElementById('lbl-task-priority'),
            lblTaskCategory: document.getElementById('lbl-task-category'),
            lblTaskDesc: document.getElementById('lbl-task-desc'),
            btnAddText: document.getElementById('btn-add-task'),
            statsTitle: document.getElementById('stats-title'),
            countTotal: document.getElementById('count-total'),
            countCompleted: document.getElementById('count-completed'),
            lblTotal: document.getElementById('lbl-total'),
            lblCompleted: document.getElementById('lbl-completed'),
            optHigh: document.getElementById('opt-high'),
            optMedium: document.getElementById('opt-medium'),
            optLow: document.getElementById('opt-low'),
            optWork: document.getElementById('opt-work'),
            optPersonal: document.getElementById('opt-personal'),
            optShopping: document.getElementById('opt-shopping'),
            optEdu: document.getElementById('opt-edu'),
            filterAllCat: document.getElementById('filter-all-cat'),
            filterAllStatus: document.getElementById('filter-all-status'),
            filterPending: document.getElementById('filter-pending'),
            filterComplete: document.getElementById('filter-complete'),
            txtExport: document.getElementById('txt-export'),
            txtImport: document.getElementById('txt-import'),
            txtReset: document.getElementById('txt-reset'),
            footerCopyright: document.getElementById('footer-copyright'),
            footerCreator: document.getElementById('footer-creator')
        };

        // Chart instantiation
        let chartInstance = null;

        // Load Initial State
        function initialize() {
            // Load from localStorage
            const savedTasks = localStorage.getItem('taskflow_tasks');
            const savedLang = localStorage.getItem('taskflow_lang');
            const savedTheme = localStorage.getItem('taskflow_theme');

            if (savedTasks) state.tasks = JSON.parse(savedTasks);
            else {
                // Pre-populate with beautiful test cases
                state.tasks = [
                    { id: 't1', title: 'Plan Study Schedule', priority: 'High', category: 'Education', desc: 'Design intensive study schedule. Focus on high priority topics first.', completed: false, createdAt: Date.now() },
                    { id: 't2', title: 'Buy Weekly Grocery Items', priority: 'Medium', category: 'Shopping', desc: 'Get milk, coffee beans, almonds, and items on the fridge list.', completed: true, createdAt: Date.now() - 10000 },
                    { id: 't3', title: 'Complete Presentation Slides', priority: 'High', category: 'Work', desc: 'Synthesize details and create visually elegant mockups.', completed: false, createdAt: Date.now() - 20000 }
                ];
                saveTasks();
            }

            if (savedLang) state.lang = savedLang;
            if (savedTheme) state.theme = savedTheme;
            else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                state.theme = 'dark';
            }

            applyTheme();
            applyLanguage();
            renderTasks();
            updateChart();
            lucide.createIcons();
        }

        // Save functions
        function saveTasks() {
            localStorage.setItem('taskflow_tasks', JSON.stringify(state.tasks));
        }

        // Apply visual theme dark/light
        function applyTheme() {
            if (state.theme === 'dark') {
                document.documentElement.classList.add('dark');
                elements.themeIcon.setAttribute('data-lucide', 'sun');
            } else {
                document.documentElement.classList.remove('dark');
                elements.themeIcon.setAttribute('data-lucide', 'moon');
            }
            lucide.createIcons();
            localStorage.setItem('taskflow_theme', state.theme);
        }

        // Translate Strings
        function applyLanguage() {
            const d = dict[state.lang];
            
            elements.langText.innerText = d.langToggle;
            elements.brandName.innerText = d.brand;
            elements.formTitle.innerText = d.formTitle;
            elements.lblTaskTitle.innerText = d.lblTitle;
            elements.lblTaskPriority.innerText = d.lblPriority;
            elements.lblTaskCategory.innerText = d.lblCategory;
            elements.lblTaskDesc.innerText = d.lblDesc;
            elements.btnAddText.innerText = d.btnAdd;
            elements.statsTitle.innerText = d.statsTitle;
            elements.lblTotal.innerText = d.totalTasks;
            elements.lblCompleted.innerText = d.completedTasks;
            elements.searchInput.placeholder = d.searchPlaceholder;
            
            // Options translation
            elements.optHigh.innerText = d.priorityHigh;
            elements.optMedium.innerText = d.priorityMedium;
            elements.optLow.innerText = d.priorityLow;
            
            elements.optWork.innerText = d.categoryWork;
            elements.optPersonal.innerText = d.categoryPersonal;
            elements.optShopping.innerText = d.categoryShopping;
            elements.optEdu.innerText = d.categoryEdu;

            elements.filterAllCat.innerText = d.allCat;
            elements.filterAllStatus.innerText = d.allStatus;
            elements.filterPending.innerText = d.pending;
            elements.filterComplete.innerText = d.complete;
            
            elements.taskTitle.placeholder = d.placeholderTitle;
            elements.taskDesc.placeholder = d.placeholderDesc;

            elements.txtExport.innerText = d.export;
            elements.txtImport.innerText = d.import;
            elements.txtReset.innerText = d.reset;

            elements.footerCopyright.innerText = d.copyright;
            elements.footerCreator.innerText = d.creator;

            localStorage.setItem('taskflow_lang', state.lang);
        }

        // Render Cards
        function renderTasks() {
            elements.tasksContainer.innerHTML = '';
            
            const searchVal = elements.searchInput.value.toLowerCase().trim();
            const catFilter = elements.filterCategory.value;
            const statusFilter = elements.filterStatus.value;

            // Filter calculation
            const filtered = state.tasks.filter(task => {
                const matchesSearch = task.title.toLowerCase().includes(searchVal) || task.desc.toLowerCase().includes(searchVal);
                const matchesCat = catFilter === 'all' || task.category === catFilter;
                const matchesStatus = statusFilter === 'all' || 
                                     (statusFilter === 'completed' && task.completed) || 
                                     (statusFilter === 'pending' && !task.completed);
                return matchesSearch && matchesCat && matchesStatus;
            });

            // Count calculations
            elements.countTotal.innerText = state.tasks.length;
            elements.countCompleted.innerText = state.tasks.filter(t => t.completed).length;

            if (filtered.length === 0) {
                elements.tasksContainer.innerHTML = \`
                    <div class="flex flex-col items-center justify-center py-16 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/40 p-8 text-center transition">
                        <div class="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-slate-400 dark:text-slate-500 mb-3">
                            <i data-lucide="inbox" class="w-8 h-8"></i>
                        </div>
                        <p class="text-sm text-slate-500 dark:text-slate-400 max-w-sm">\${dict[state.lang].noTasks}</p>
                    </div>
                \`;
                lucide.createIcons();
                return;
            }

            // High Priority First
            filtered.sort((a,b) => {
                const weight = { 'High': 3, 'Medium': 2, 'Low': 1 };
                return weight[b.priority] - weight[a.priority];
            });

            filtered.forEach(task => {
                const badgeColor = task.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                   task.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                                   'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';

                const categoryIcon = task.category === 'Work' ? '💼' :
                                     task.category === 'Personal' ? '🏠' :
                                     task.category === 'Shopping' ? '🛒' : '📚';

                elements.tasksContainer.innerHTML += \`
                    <div id="card-\${task.id}" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-xl flex items-start justify-between shadow-sm hover:shadow-md transition-all duration-150 relative overflow-hidden group">
                        <div class="flex items-start space-x-3.5 pr-2 w-full">
                            <button onclick="toggleTask('\${task.id}')" class="mt-1 cursor-pointer w-5 h-5 rounded border border-slate-300 dark:border-slate-600 flex items-center justify-center hover:border-blue-500 dark:hover:border-blue-400 transition \${task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'text-transparent bg-transparent'}">
                                <i data-lucide="check" class="w-3.5 h-3.5"></i>
                            </button>
                            <div class="space-y-1.5 w-full">
                                <div class="flex items-center flex-wrap gap-2">
                                    <span class="text-sm font-semibold \${task.completed ? 'line-through text-slate-400 decoration-slate-300 dark:decoration-slate-700' : 'text-slate-900 dark:text-white'}">\${htmlEscape(task.title)}</span>
                                    <span class="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-full \${badgeColor}">
                                        \${task.priority}
                                    </span>
                                    <span class="text-xs text-slate-400 font-medium">
                                        \${categoryIcon} \${task.category}
                                    </span>
                                </div>
                                <p class="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-normal max-w-lg">\${htmlEscape(task.desc)}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-1.5 opacity-10 md:opacity-0 group-hover:opacity-100 transition duration-150">
                            <button onclick="deleteTask('\${task.id}')" class="p-1.5 cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-rose-500 hover:text-rose-600 transition">
                                <i data-lucide="trash" class="w-4 h-4"></i>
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

        // Toggle Done
        window.toggleTask = function(id) {
            state.tasks = state.tasks.map(t => {
                if (t.id === id) return { ...t, completed: !t.completed };
                return t;
            });
            saveTasks();
            renderTasks();
            updateChart();
        }

        // Delete Core Click
        window.deleteTask = function(id) {
            // Anim fade first
            const el = document.getElementById('card-' + id);
            if (el) {
                el.style.transform = 'scale(0.9)';
                el.style.opacity = '0';
                setTimeout(() => {
                    state.tasks = state.tasks.filter(t => t.id !== id);
                    saveTasks();
                    renderTasks();
                    updateChart();
                }, 150);
            }
        }

        // Chart Loader
        function updateChart() {
            const completed = state.tasks.filter(t => t.completed).length;
            const pending = state.tasks.length - completed;

            const isDark = document.documentElement.classList.contains('dark');
            const gridColor = isDark ? '#1e293b' : '#f1f5f9';
            const labelColor = isDark ? '#94a3b8' : '#64748b';

            if (chartInstance) {
                chartInstance.destroy();
            }

            const ctx = document.getElementById('stats-chart').getContext('2d');
            if (state.tasks.length === 0) {
                ctx.clearRect(0,0,100,100);
                return;
            }

            chartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: state.lang === 'en' ? ['Completed', 'Pending'] : ['সম্পন্ন', 'বাকি আছে'],
                    datasets: [{
                        data: [completed, pending],
                        backgroundColor: ['#10B981', '#3B82F6'],
                        borderWidth: isDark ? 2 : 1,
                        borderColor: isDark ? '#0f172a' : '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                boxWidth: 10,
                                font: { size: 10, family: 'Inter' },
                                color: labelColor
                            }
                        }
                    },
                    cutout: '70%'
                }
            });
        }

        // Action Events Listeners
        elements.langToggle.addEventListener('click', () => {
            state.lang = state.lang === 'en' ? 'bn' : 'en';
            applyLanguage();
            renderTasks();
            updateChart();
        });

        elements.themeToggle.addEventListener('click', () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            applyTheme();
            updateChart();
        });

        // Add task onSubmit
        elements.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = elements.taskTitle.value.trim();
            const priority = elements.taskPriority.value;
            const category = elements.taskCategory.value;
            const desc = elements.taskDesc.value.trim();

            if (!title) return;

            const newTask = {
                id: 't-' + Date.now().toString(36),
                title,
                priority,
                category,
                desc: desc || '-',
                completed: false,
                createdAt: Date.now()
            };

            state.tasks.push(newTask);
            saveTasks();
            
            // Reset fields
            elements.taskTitle.value = '';
            elements.taskDesc.value = '';
            
            renderTasks();
            updateChart();
        });

        // Live Filters
        elements.searchInput.addEventListener('input', renderTasks);
        elements.filterCategory.addEventListener('change', renderTasks);
        elements.filterStatus.addEventListener('change', renderTasks);

        // Reset Dashboard
        elements.btnReset.addEventListener('click', () => {
            const confirmMsg = dict[state.lang].confirmReset;
            if (confirm(confirmMsg)) {
                state.tasks = [];
                saveTasks();
                renderTasks();
                updateChart();
            }
        });

        // Backup Export
        elements.btnExport.addEventListener('click', () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.tasks, null, 2));
            const dlAnchorElem = document.createElement('a');
            dlAnchorElem.setAttribute("href", dataStr);
            dlAnchorElem.setAttribute("download", "taskflow_backup.json");
            dlAnchorElem.click();
        });

        // Backup Import
        elements.btnImportFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(evt) {
                try {
                    const parsed = JSON.parse(evt.target.result);
                    if (Array.isArray(parsed)) {
                        state.tasks = parsed;
                        saveTasks();
                        renderTasks();
                        updateChart();
                        alert(state.lang === 'en' ? 'Backup imported successfully!' : 'ব্যাকআপ সফলভাবে ডাটাবেজে যুক্ত হয়েছে!');
                    } else {
                        alert(state.lang === 'en' ? 'Malformed backup file!' : 'ভুল ফাইল ফরম্যাট!');
                    }
                } catch(err) {
                    alert('Error reading backup file!');
                }
            };
            reader.readAsText(file);
        });

        // Fire engine launch
        window.addEventListener('DOMContentLoaded', initialize);
    </script>
</body>
</html>`,
    
    'app/manifest.json': `{
  "name": "TaskFlow - Task Management App",
  "short_name": "TaskFlow",
  "description": "Simple task management and productivity tracking for students and professionals.",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3B82F6",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "./logo.svg",
      "mimeType": "image/svg+xml",
      "sizes": "any",
      "purpose": "any maskable"
    }
  ]
}`,
    
    'app/service-worker.js': `const CACHE_NAME = 'taskflow-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo.svg',
  'https://cdn.tailwindcss.com',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://unpkg.com/lucide@latest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});`,
    
    'app/logo.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect width="512" height="512" rx="128" fill="#3B82F6"/>
  <!-- Checkmark Graphic -->
  <rect x="120" y="120" width="272" height="272" rx="40" fill="white" stroke="#10B981" stroke-width="24"/>
  <path d="M190 260 L245 315 L325 195" stroke="#10B981" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    
    'website/index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TaskFlow - Minimal Productivity Engine</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #fafbfc;
        }
        .code-font {
            font-family: 'JetBrains Mono', monospace;
        }
    </style>
</head>
<body class="text-slate-900 bg-slate-50 antialiased selection:bg-blue-500 selection:text-white">

    <!-- Header & Brand -->
    <header class="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div class="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <div class="flex items-center space-x-3">
                <div class="p-2.5 bg-blue-500 text-white rounded-xl shadow-md shadow-blue-500/20">
                    <i data-lucide="check-square" class="w-5 h-5"></i>
                </div>
                <span class="text-lg font-extrabold tracking-tight">TaskFlow</span>
            </div>

            <!-- Launcher Link -->
            <a href="../app/index.html" class="inline-flex items-center space-x-1 px-5 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition shadow-md shadow-blue-600/15 cursor-pointer">
                <span>Launch App</span>
                <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
            </a>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="max-w-6xl mx-auto px-6 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div class="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 mr-1 animate-pulse"></i>
                <span>Offline-First Progressive Web App</span>
            </div>
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Manage Your Tasks <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Effortlessly</span>
            </h1>
            <p class="text-lg text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A lightweight productivity dashboard that keeps your focus laser-sharp. Built with full bilingual translation, statistics tracking, and offline sync.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a href="../app/index.html" class="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-semibold rounded-xl transition shadow-lg shadow-blue-600/20 text-base cursor-pointer">
                    <i data-lucide="rocket" class="w-5 h-5"></i>
                    <span>Access TaskFlow Now</span>
                </a>
                <a href="#features" class="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 h-14 border border-slate-200 hover:bg-slate-100/50 text-slate-700 font-semibold rounded-xl text-sm transition">
                    <span>Explore Features</span>
                </a>
            </div>
        </div>
        
        <!-- App mockup display -->
        <div class="lg:col-span-5 flex justify-center">
            <div class="relative w-full max-w-[340px] bg-slate-900 rounded-[50px] p-4 shadow-2xl border-4 border-slate-800">
                <div class="absolute top-[30px] left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-900 rounded-full z-10 flex items-center justify-center">
                    <div class="w-3 h-3 bg-slate-800 rounded-full border border-slate-700/50 mr-4"></div>
                    <div class="w-2 h-2 bg-slate-800 rounded-full"></div>
                </div>
                <!-- Interactive iframe mockup preview running the actual app -->
                <div class="bg-slate-50 rounded-[36px] overflow-hidden aspect-[9/19] border border-slate-700/50 relative shadow-inner">
                    <iframe src="../app/index.html" class="w-full h-full border-0 select-none pointer-events-none opacity-90 scale-[1.01] origin-top"></iframe>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="bg-white border-y border-slate-100 py-24">
        <div class="max-w-6xl mx-auto px-6">
            <div class="max-w-2xl mx-auto text-center space-y-4 mb-16">
                <h2 class="text-3xl font-extrabold tracking-tight text-slate-900">Crafted For Instant Output</h2>
                <p class="text-slate-500">Every feature is designed to cut through operational load, keeping your focus on action.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <!-- Card 1 -->
                <div class="bg-slate-50/50 border border-slate-100 p-6 rounded-2xl hover:border-blue-500 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-200">
                    <div class="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mb-5">
                        <i data-lucide="check-square" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-base font-bold text-slate-900 mb-2">Smart High/Low Prioritization</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">Instantly sort task priorities so you know precisely what requires immediate action.</p>
                </div>

                <!-- Card 2 -->
                <div class="bg-slate-50/50 border border-slate-100 p-6 rounded-2xl hover:border-blue-500 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-200">
                    <div class="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit mb-5">
                        <i data-lucide="bar-chart-2" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-base font-bold text-slate-900 mb-2">Productivity Progress Logs</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">Dynamic completion counters track ratio goals in interactive circular stat charts.</p>
                </div>

                <!-- Card 3 -->
                <div class="bg-slate-50/50 border border-slate-100 p-6 rounded-2xl hover:border-blue-500 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-200">
                    <div class="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit mb-5">
                        <i data-lucide="globe" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-base font-bold text-slate-900 mb-2">Dual English-Bangla Core</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">A native localized translation module offers full support in Bangla and English.</p>
                </div>

                <!-- Card 4 -->
                <div class="bg-slate-50/50 border border-slate-100 p-6 rounded-2xl hover:border-blue-500 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-200">
                    <div class="p-3 bg-amber-50 text-amber-600 rounded-xl w-fit mb-5">
                        <i data-lucide="database" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-base font-bold text-slate-900 mb-2">Offline Local Sync</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">Saves strictly to your browserLocalStorage, enabling complete offline utility securely.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- How It Works Section -->
    <section class="max-w-6xl mx-auto px-6 py-24">
        <div class="max-w-2xl mx-auto text-center space-y-4 mb-20">
            <h2 class="text-3xl font-extrabold tracking-tight text-slate-900">How to Use TaskFlow</h2>
            <p class="text-slate-500">Supercharge your focus in three remarkably simple steps.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div class="hidden md:block absolute top-12 left-1/4 right-1/4 h-[1px] bg-indigo-100 z-0"></div>
            
            <!-- Step 1 -->
            <div class="text-center relative z-10 space-y-4">
                <div class="mx-auto w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center rounded-full text-lg font-bold shadow-md shadow-indigo-500/10">
                    1
                </div>
                <h3 class="text-lg font-bold text-slate-950">Add Tasks</h3>
                <p class="text-xs leading-relaxed text-slate-500 px-4">Enter titles, assign priority tiers, and write optional descriptive context for lists.</p>
            </div>

            <!-- Step 2 -->
            <div class="text-center relative z-10 space-y-4">
                <div class="mx-auto w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center rounded-full text-lg font-bold shadow-md shadow-indigo-500/10">
                    2
                </div>
                <h3 class="text-lg font-bold text-slate-955">Engage Focus</h3>
                <p class="text-xs leading-relaxed text-slate-500 px-4">Toggle between Bangla and English language models, and select eye-safe Dark Theme tags.</p>
            </div>

            <!-- Step 3 -->
            <div class="text-center relative z-10 space-y-4">
                <div class="mx-auto w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center rounded-full text-lg font-bold shadow-md shadow-indigo-500/10">
                    3
                </div>
                <h3 class="text-lg font-bold text-slate-957">Tick Completion</h3>
                <p class="text-xs leading-relaxed text-slate-500 px-4">Tick completed items off to immediately update statistics indices, and backup files via JSON keys.</p>
            </div>
        </div>
    </section>

    <!-- Creator Section -->
    <section class="max-w-4xl mx-auto px-6 py-16 bg-slate-100/50 border border-slate-200/40 rounded-3xl mb-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div class="md:col-span-4 flex justify-center">
            <div class="relative w-32 h-32 rounded-2xl bg-blue-50 border border-slate-200/50 flex items-center justify-center text-blue-500 text-4xl font-black shadow-md shadow-blue-500/5">
                JD
                <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white">✓</div>
            </div>
        </div>
        <div class="md:col-span-8 text-center md:text-left space-y-3.5">
            <h3 class="text-xl font-bold">About the Creator</h3>
            <p class="text-xs text-slate-500 leading-relaxed">
                Hello, I am John Doe! Designed TaskFlow as a lightweight daily productivity aid. Feel free to contact me for suggestions, or clone this full offline dashboard index.
            </p>
            <div class="flex items-center justify-center md:justify-start space-x-4 text-xs font-semibold">
                <span class="text-slate-400 font-normal">Contact:</span>
                <a href="mailto:john@example.com" class="text-blue-600 hover:underline">john@example.com</a>
                <span class="text-slate-200">|</span>
                <a href="#" class="text-slate-600 hover:text-indigo-600 transition">GitHub Profile</a>
            </div>
        </div>
    </section>

    <!-- CTA Launcher Section -->
    <section class="bg-gradient-to-br from-slate-900 to-indigo-950 text-white py-20 px-6 text-center shadow-xl relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div class="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to Boost Your Output?</h2>
            <p class="text-indigo-100 text-sm max-w-lg mx-auto">
                Access TaskFlow instantly. Progressive Web Application architecture allows single-click home screen installation on any mobile or desktop.
            </p>
            <div class="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a href="../app/index.html" class="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 h-14 bg-white hover:bg-slate-50 text-blue-900 font-bold rounded-xl transition shadow-lg text-base cursor-pointer">
                    <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                    <span>Launch Application</span>
                </a>
                <a href="#" class="w-full sm:w-auto inline-flex items-center justify-center space-x-1 px-5 h-14 bg-indigo-900/60 hover:bg-indigo-900/80 text-white font-semibold rounded-xl text-xs transition border border-indigo-700/50">
                    <i data-lucide="download" class="w-4 h-4 mr-1"></i>
                    <span>Add to Home Screen</span>
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-950 text-slate-500 py-12 text-center text-xs border-t border-slate-900">
        <div class="max-w-6xl mx-auto px-6 space-y-4">
            <p>&copy; 2026 TaskFlow PWA Project. Licensed under Apache-2.0.</p>
            <p class="text-[10px] text-slate-600">Created by John Doe (john@example.com) &middot; Empowering minimalist productivity loops offline.</p>
        </div>
    </footer>

    <script>
        // Init Lucide graphic icons
        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
        });
    </script>
</body>
</html>`,
    
    'website/logo.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect width="512" height="512" rx="128" fill="#3B82F6"/>
  <!-- Checkmark Graphic -->
  <rect x="120" y="120" width="272" height="272" rx="40" fill="white" stroke="#10B981" stroke-width="24"/>
  <path d="M190 260 L245 315 L325 195" stroke="#10B981" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    
    'README.md': `# TaskFlow - PWA + Landing Site Project

TaskFlow is a highly effective, offline-first personal productivity planner built as a Progressive Web Application.

## Project Structure

This self-contained project has been categorized under:
- \`/app\` - Main PWA App directory containing \`index.html\`, PWA \`manifest.json\`, caching \`service-worker.js\`, and launcher \`logo.svg\`.
- \`/website\` - Beautiful single-page scrollable responsive landing page with responsive widgets showcasing app features.

## Getting Started

1. **Local Preview**: Open \`website/index.html\` to access the marketing showcase or navigate straight to \`app/index.html\` to load inside desktop browsers offline.
2. **Offline Mode**: A service-worker logs initial files into cache. Simply add TaskFlow on any web server, launch once, and load even without connection next time!

## Deployment Guide

See the full setup tutorial in \`DEPLOYMENT_GUIDE.md\`.`,
    
    'DEPLOYMENT_GUIDE.md': `# Easy Deployment Guide for TaskFlow

## Standard GitHub Pages Deployment

1. **Initialize Git Repository**
   \`\`\`bash
   git init
   git add .
   git commit -m "feat: initial TaskFlow PWA commit"
   \`\`\`

2. **Push to GitHub**
   Create a repository named \`taskflow\` on your GitHub account, then link and push:
   \`\`\`bash
   git remote add origin https://github.com/[your-username]/taskflow.git
   git branch -M main
   git push -u origin main
   \`\`\`

3. **Enable GitHub Pages**
   - Go to your repository settings page on GitHub.
   - Navigate to the **Pages** menu on the left side-bar.
   - Set **Build and deployment Source** to "Deploy from a branch", then set branch to \`main\` (and directory to \`root (\/)\`), and save.
   - Access your landing website at: \`https://[username].github.io/taskflow/website/\`
   - Access your working PWA App at: \`https://[username].github.io/taskflow/app/\`

## PWA Mobile Installation

1. Launch the App URL in iOS Safari or Android Google Chrome.
2. Hit the **Share / Browser Menu** button on screens.
3. Select **Add to Home Screen** (or **Install App** popup on Android).
4. TaskFlow will open in its own stand-alone borderless app window browser framework instantly!`
  }
};
