// ===== TO-DO LIST LIFE DASHBOARD =====
// By: yugisfl | Coding Camp AWS - Batch 29 June 2026

// ===== LOCAL STORAGE KEYS =====
const STORAGE = {
    TASKS: 'dashboard_tasks',
    LINKS: 'dashboard_links',
    NAME: 'dashboard_name',
    THEME: 'dashboard_theme',
    POMODORO_DURATION: 'dashboard_pomodoro'
};

// ===== GLOBAL VARIABLES =====
let tasks = [];
let links = [];
let userName = 'Yugi Saeful';
let isDarkMode = false;
let pomoDuration = 25; // minutes
let timerInterval = null;
let timeLeft = pomoDuration * 60; // seconds
let isTimerRunning = false;
let currentEditingTaskId = null;
let sortBy = 'newest'; // default sort

// ===== DOM ELEMENTS =====
const clockEl = document.getElementById('clock');
const dateEl = document.getElementById('date');
const greetingEl = document.getElementById('greeting');
const greetingNameEl = document.getElementById('greeting-name');
const btnEditName = document.getElementById('btn-edit-name');
const nameForm = document.getElementById('name-form');
const inputName = document.getElementById('input-name');
const btnSaveName = document.getElementById('btn-save-name');
const btnCancelName = document.getElementById('btn-cancel-name');
const btnTheme = document.getElementById('btn-theme');

const pomodoroMinutesInput = document.getElementById('pomodoro-minutes');
const btnSetDuration = document.getElementById('btn-set-duration');
const timerDisplay = document.getElementById('timer-display');
const timerStatus = document.getElementById('timer-status');
const btnStart = document.getElementById('btn-start');
const btnStop = document.getElementById('btn-stop');
const btnReset = document.getElementById('btn-reset');

const inputTask = document.getElementById('input-task');
const btnAddTask = document.getElementById('btn-add-task');
const taskList = document.getElementById('task-list');
const sortTasksSelect = document.getElementById('sort-tasks');

const inputLinkName = document.getElementById('input-link-name');
const inputLinkUrl = document.getElementById('input-link-url');
const btnAddLink = document.getElementById('btn-add-link');
const linksContainer = document.getElementById('links-container');
const linksEmpty = document.getElementById('links-empty');

const editModal = document.getElementById('edit-modal');
const editTaskInput = document.getElementById('edit-task-input');
const btnSaveEdit = document.getElementById('btn-save-edit');
const btnCancelEdit = document.getElementById('btn-cancel-edit');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 To-Do List Life Dashboard Initialized');
    
    loadFromLocalStorage();
    updateClockAndDate();
    updateGreeting();
    updateTimerDisplay();
    sortAndRenderTasks();
    renderLinks();
    
    // Update clock every second
    setInterval(updateClockAndDate, 1000);
    
    // Update greeting every minute
    setInterval(updateGreeting, 60000);
    
    setupEventListeners();
});

// ===== LOCAL STORAGE FUNCTIONS =====
function loadFromLocalStorage() {
    // Load tasks
    const savedTasks = localStorage.getItem(STORAGE.TASKS);
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    
    // Load links
    const savedLinks = localStorage.getItem(STORAGE.LINKS);
    if (savedLinks) {
        links = JSON.parse(savedLinks);
    }
    
    // Load name
    const savedName = localStorage.getItem(STORAGE.NAME);
    if (savedName) {
        userName = savedName;
    }
    greetingNameEl.textContent = `Hello, ${userName}! 👋`;
    
    // Load theme
    const savedTheme = localStorage.getItem(STORAGE.THEME);
    if (savedTheme === 'dark') {
        isDarkMode = true;
        document.body.classList.add('dark');
        document.body.classList.remove('light');
        btnTheme.textContent = '☀️';
    }
    
    // Load pomodoro duration
    const savedDuration = localStorage.getItem(STORAGE.POMODORO_DURATION);
    if (savedDuration) {
        pomoDuration = parseInt(savedDuration);
        pomodoroMinutesInput.value = pomoDuration;
        timeLeft = pomoDuration * 60;
    }
    
    console.log('📦 Data loaded from Local Storage');
}

function saveTasks() {
    localStorage.setItem(STORAGE.TASKS, JSON.stringify(tasks));
}

function saveLinks() {
    localStorage.setItem(STORAGE.LINKS, JSON.stringify(links));
}

function saveName() {
    localStorage.setItem(STORAGE.NAME, userName);
}

function saveTheme() {
    localStorage.setItem(STORAGE.THEME, isDarkMode ? 'dark' : 'light');
}

function savePomoDuration() {
    localStorage.setItem(STORAGE.POMODORO_DURATION, pomoDuration.toString());
}

// ===== CLOCK & GREETING =====
function updateClockAndDate() {
    const now = new Date();
    
    // Update clock (HH:MM:SS)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Update date
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();
    
    dateEl.textContent = `${dayName}, ${date} ${monthName} ${year}`;
}

function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    let emoji = '';
    
    if (hour >= 5 && hour < 12) {
        greeting = 'Good Morning';
        emoji = '☀️';
    } else if (hour >= 12 && hour < 17) {
        greeting = 'Good Afternoon';
        emoji = '☀️';
    } else if (hour >= 17 && hour < 21) {
        greeting = 'Good Evening';
        emoji = '🌆';
    } else {
        greeting = 'Good Night';
        emoji = '🌙';
    }
    
    greetingEl.textContent = greeting + ' ' + emoji;
    greetingNameEl.textContent = `Hello, ${userName}! 👋`;
}

// ===== NAME CUSTOMIZATION (Challenge) =====
function setupNameHandlers() {
    btnEditName.addEventListener('click', () => {
        nameForm.classList.remove('hidden');
        inputName.value = userName;
        inputName.focus();
    });
    
    btnSaveName.addEventListener('click', saveNameHandler);
    btnCancelName.addEventListener('click', () => {
        nameForm.classList.add('hidden');
    });
    
    inputName.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveNameHandler();
        } else if (e.key === 'Escape') {
            nameForm.classList.add('hidden');
        }
    });
}

function saveNameHandler() {
    const newName = inputName.value.trim();
    if (newName) {
        userName = newName;
        greetingNameEl.textContent = `Hello, ${userName}! 👋`;
        saveName();
        nameForm.classList.add('hidden');
        console.log('✅ Name saved:', userName);
    }
}

// ===== THEME TOGGLE (Challenge) =====
function setupThemeHandler() {
    btnTheme.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        
        if (isDarkMode) {
            document.body.classList.add('dark');
            document.body.classList.remove('light');
            btnTheme.textContent = '☀️';
        } else {
            document.body.classList.add('light');
            document.body.classList.remove('dark');
            btnTheme.textContent = '🌙';
        }
        
        saveTheme();
        console.log('🎨 Theme toggled:', isDarkMode ? 'Dark' : 'Light');
    });
}

// ===== POMODORO TIMER (with changeable duration - Challenge) =====
function setupTimerHandlers() {
    btnSetDuration.addEventListener('click', () => {
        const newDuration = parseInt(pomodoroMinutesInput.value);
        if (newDuration > 0 && newDuration <= 120) {
            pomoDuration = newDuration;
            timeLeft = pomoDuration * 60;
            updateTimerDisplay();
            savePomoDuration();
            console.log('⏱️ Pomodoro duration set to:', pomoDuration, 'minutes');
        } else {
            alert('Durasi harus antara 1-120 menit');
        }
    });
    
    btnStart.addEventListener('click', startTimer);
    btnStop.addEventListener('click', stopTimer);
    btnReset.addEventListener('click', resetTimer);
}

function startTimer() {
    if (!isTimerRunning) {
        isTimerRunning = true;
        btnStart.disabled = true;
        timerStatus.textContent = 'Focus time! 🎯';
        
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            
            if (timeLeft <= 0) {
                stopTimer();
                timerStatus.textContent = '✨ Great job! Time for a break!';
                alert('⏰ Pomodoro complete! Time for a break.');
                resetTimer();
            }
        }, 1000);
        
        console.log('▶️ Timer started');
    }
}

function stopTimer() {
    if (isTimerRunning) {
        isTimerRunning = false;
        btnStart.disabled = false;
        clearInterval(timerInterval);
        timerStatus.textContent = 'Timer paused ⏸';
        console.log('⏸️ Timer stopped');
    }
}

function resetTimer() {
    stopTimer();
    timeLeft = pomoDuration * 60;
    updateTimerDisplay();
    timerStatus.textContent = 'Ready to focus!';
    console.log('🔄 Timer reset');
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// ===== TO-DO LIST =====
function setupTaskHandlers() {
    btnAddTask.addEventListener('click', addTask);
    
    inputTask.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    // Challenge: Sort tasks
    sortTasksSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        sortAndRenderTasks();
        console.log('🔄 Tasks sorted by:', sortBy);
    });
}

function addTask() {
    const taskText = inputTask.value.trim();
    
    if (!taskText) {
        alert('Task cannot be empty!');
        return;
    }
    
    // Challenge: Prevent duplicate tasks
    const isDuplicate = tasks.some(task => 
        task.text.toLowerCase() === taskText.toLowerCase()
    );
    
    if (isDuplicate) {
        alert('⚠️ This task already exists! Please enter a different task.');
        return;
    }
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        done: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    saveTasks();
    sortAndRenderTasks();
    
    inputTask.value = '';
    console.log('✅ Task added:', taskText);
}

// Challenge: Sort tasks function
function sortAndRenderTasks() {
    let sortedTasks = [...tasks];
    
    switch (sortBy) {
        case 'newest':
            sortedTasks.sort((a, b) => b.id - a.id);
            break;
        case 'oldest':
            sortedTasks.sort((a, b) => a.id - b.id);
            break;
        case 'alphabetical':
            sortedTasks.sort((a, b) => a.text.localeCompare(b.text));
            break;
        case 'completed':
            sortedTasks.sort((a, b) => b.done - a.done);
            break;
        case 'pending':
            sortedTasks.sort((a, b) => a.done - b.done);
            break;
    }
    
    renderTasks(sortedTasks);
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveTasks();
        sortAndRenderTasks();
        console.log('🔄 Task toggled:', task.text, task.done);
    }
}

function openEditModal(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        currentEditingTaskId = id;
        editTaskInput.value = task.text;
        editModal.classList.remove('hidden');
        editTaskInput.focus();
    }
}

function saveEdit() {
    const newText = editTaskInput.value.trim();
    
    if (!newText) {
        alert('Task cannot be empty!');
        return;
    }
    
    // Check for duplicates (excluding current task)
    const isDuplicate = tasks.some(task => 
        task.id !== currentEditingTaskId && 
        task.text.toLowerCase() === newText.toLowerCase()
    );
    
    if (isDuplicate) {
        alert('⚠️ This task already exists! Please enter a different task.');
        return;
    }
    
    const task = tasks.find(t => t.id === currentEditingTaskId);
    if (task) {
        task.text = newText;
        saveTasks();
        sortAndRenderTasks();
        closeEditModal();
        console.log('✏️ Task edited:', newText);
    }
}

function closeEditModal() {
    editModal.classList.add('hidden');
    currentEditingTaskId = null;
}

function deleteTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task && confirm(`Delete task "${task.text}"?`)) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        sortAndRenderTasks();
        console.log('🗑️ Task deleted:', task.text);
    }
}

function renderTasks(tasksToRender = tasks) {
    taskList.innerHTML = '';
    
    if (tasksToRender.length === 0) {
        taskList.innerHTML = '<li class="empty-state">No tasks yet. Start adding some!</li>';
        return;
    }
    
    tasksToRender.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.done ? 'done' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${escapeHtml(task.text)}</span>
            <div class="task-actions">
                <button class="btn-task btn-edit-task" onclick="openEditModal(${task.id})">Edit</button>
                <button class="btn-task btn-delete-task" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        
        taskList.appendChild(li);
    });
}

// ===== QUICK LINKS =====
function setupLinkHandlers() {
    btnAddLink.addEventListener('click', addLink);
    
    inputLinkUrl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addLink();
        }
    });
}

function addLink() {
    const linkName = inputLinkName.value.trim();
    const linkUrl = inputLinkUrl.value.trim();
    
    if (!linkName || !linkUrl) {
        alert('Link name and URL cannot be empty!');
        return;
    }
    
    // Validate URL
    if (!linkUrl.startsWith('http://') && !linkUrl.startsWith('https://')) {
        alert('URL must start with http:// or https://');
        return;
    }
    
    const newLink = {
        id: Date.now(),
        name: linkName,
        url: linkUrl
    };
    
    links.push(newLink);
    saveLinks();
    renderLinks();
    
    inputLinkName.value = '';
    inputLinkUrl.value = '';
    console.log('🔗 Link added:', linkName);
}

function deleteLink(id) {
    const link = links.find(l => l.id === id);
    if (link && confirm(`Delete link "${link.name}"?`)) {
        links = links.filter(l => l.id !== id);
        saveLinks();
        renderLinks();
        console.log('🗑️ Link deleted:', link.name);
    }
}

function renderLinks() {
    linksContainer.innerHTML = '';
    
    if (links.length === 0) {
        linksEmpty.style.display = 'block';
        return;
    }
    
    linksEmpty.style.display = 'none';
    
    links.forEach(link => {
        const linkDiv = document.createElement('div');
        linkDiv.className = 'link-item';
        
        const anchor = document.createElement('a');
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = link.name;
        
        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete-link';
        btnDelete.textContent = '×';
        btnDelete.onclick = (e) => {
            e.preventDefault();
            deleteLink(link.id);
        };
        
        linkDiv.appendChild(anchor);
        linkDiv.appendChild(btnDelete);
        linksContainer.appendChild(linkDiv);
    });
}

// ===== EDIT MODAL HANDLERS =====
function setupModalHandlers() {
    btnSaveEdit.addEventListener('click', saveEdit);
    btnCancelEdit.addEventListener('click', closeEditModal);
    
    editTaskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit();
        } else if (e.key === 'Escape') {
            closeEditModal();
        }
    });
    
    // Close modal when clicking outside
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
}

// ===== UTILITY FUNCTIONS =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== SETUP ALL EVENT LISTENERS =====
function setupEventListeners() {
    setupNameHandlers();
    setupThemeHandler();
    setupTimerHandlers();
    setupTaskHandlers();
    setupLinkHandlers();
    setupModalHandlers();
    
    console.log('🎯 All event listeners registered');
}

// ===== EXPOSE FUNCTIONS TO GLOBAL SCOPE (for onclick handlers) =====
window.toggleTask = toggleTask;
window.openEditModal = openEditModal;
window.deleteTask = deleteTask;
window.deleteLink = deleteLink;

// ===== CONSOLE INFO =====
console.log('📋 To-Do List Life Dashboard');
console.log('✨ Features: Greeting, Clock, Timer, Tasks, Quick Links');
console.log('🎯 Challenges: Custom Name, Dark/Light Mode, Change Pomodoro, Prevent Duplicates, Sort Tasks');
console.log('💾 Data saved in Local Storage');
console.log('👤 Default user: Yugi Saeful');
