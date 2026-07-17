// --- ELEMEN UTAMA ---
const themeToggle = document.getElementById('theme-toggle');
const nameInput = document.getElementById('user-name-input');

// --- 1. SETTING BANNER / TEMA / NAMA VLA LOCALSTORAGE ---
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
        themeToggle.innerText = savedTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
    const savedName = localStorage.getItem('userName');
    if (savedName) nameInput.value = savedName;
});

themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.innerText = newTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
});

nameInput.addEventListener('input', (e) => {
    localStorage.setItem('userName', e.target.value);
});

// --- 2. JAM DIGITAL & SALAM (Bahasa Inggris Sesuai Gambar) ---
function updateClock() {
    const now = new Date();
    
    // Tampilan Jam (hh:mm:ss)
    document.getElementById('digital-clock').innerText = now.toLocaleTimeString('en-US', { hour12: false });
    
    // Tampilan Tanggal (Format: Tuesday, January 27, 2026)
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').innerText = now.toLocaleDateString('en-US', options);
    
    // Logic Ucapan Salam
    const hour = now.getHours();
    let greeting = "Good Evening";
    if (hour >= 5 && hour < 12) greeting = "Good Morning";
    else if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
    
    document.getElementById('greeting-text').innerText = greeting;
}
setInterval(updateClock, 1000);

// --- 3. POMODORO FOCUS TIMER ---
let timer;
let timeLeft = 25 * 60;
const timerDisplay = document.getElementById('timer-display');
const customMinutes = document.getElementById('custom-minutes');

function updateTimerDisplay() {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    timerDisplay.innerText = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

customMinutes.addEventListener('input', () => {
    if (!timer) {
        timeLeft = parseInt(customMinutes.value) * 60;
        updateTimerDisplay();
    }
});

document.getElementById('timer-start').addEventListener('click', () => {
    if (!timer) {
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timer);
                timer = null;
                alert("Focus session finished!");
            }
        }, 1000);
    }
});

document.getElementById('timer-stop').addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
});

document.getElementById('timer-reset').addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
    timeLeft = parseInt(customMinutes.value) * 60;
    updateTimerDisplay();
});

// --- 4. TO-DO LIST DENGAN CHECKBOX & PENCEGAH DUPLIKAT ---
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function saveTodos(todos) { localStorage.setItem('todos', JSON.stringify(todos)); }

function renderTodos() {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="todo-left">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${index})">
                <span>${todo.text}</span>
            </div>
            <button class="del-btn" onclick="deleteTodo(${index})">Delete</button>
        `;
        todoList.appendChild(li);
    });
}

document.getElementById('todo-add-btn').addEventListener('click', () => {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const text = todoInput.value.trim();
    
    if (text) {
        // Tantangan: Cegah Duplikat
        if (todos.some(t => t.text.toLowerCase() === text.toLowerCase())) {
            alert("This task already exists!");
            return;
        }
        todos.push({ text, completed: false });
        saveTodos(todos);
        todoInput.value = '';
        renderTodos();
    }
});

window.toggleTodo = (index) => {
    const todos = JSON.parse(localStorage.getItem('todos'));
    todos[index].completed = !todos[index].completed;
    saveTodos(todos);
    renderTodos();
};

window.deleteTodo = (index) => {
    const todos = JSON.parse(localStorage.getItem('todos'));
    todos.splice(index, 1);
    saveTodos(todos);
    renderTodos();
};

// --- 5. QUICK LINKS (DENGAN BEBAN TOMBOL SILANG X KECIL) ---
const linkName = document.getElementById('link-name');
const linkUrl = document.getElementById('link-url');
const linksContainer = document.getElementById('links-container');

function renderLinks() {
    const links = JSON.parse(localStorage.getItem('links') || '[]');
    linksContainer.innerHTML = '';
    
    links.forEach((link, index) => {
        const div = document.createElement('div');
        div.className = 'quick-link-wrapper';
        
        const fullUrl = link.url.startsWith('http') ? link.url : `https://${link.url}`;
        
        div.innerHTML = `
            <a class="quick-link-btn" href="${fullUrl}" target="_blank">${link.name}</a>
            <button class="link-del-btn" onclick="deleteLink(${index})">×</button>
        `;
        linksContainer.appendChild(div);
    });
}

document.getElementById('link-add-btn').addEventListener('click', () => {
    const name = linkName.value.trim();
    const url = linkUrl.value.trim();
    
    if (name && url) {
        const links = JSON.parse(localStorage.getItem('links') || '[]');
        links.push({ name, url });
        localStorage.setItem('links', JSON.stringify(links));
        linkName.value = ''; linkUrl.value = '';
        renderLinks();
    }
});

window.deleteLink = (index) => {
    const links = JSON.parse(localStorage.getItem('links'));
    links.splice(index, 1);
    localStorage.setItem('links', JSON.stringify(links));
    renderLinks();
};

// Eksekusi saat pertama muat
updateClock();
updateTimerDisplay();
renderTodos();
renderLinks();