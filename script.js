document.addEventListener('DOMContentLoaded', () => {
    // 1. КАСТОМНИЙ КУРСОР (JS для плавного руху)
    const cursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Ефект "натискання" для курсору
    document.addEventListener('mousedown', () => cursor.style.transform = 'scale(0.8)');
    document.addEventListener('mouseup', () => cursor.style.transform = 'scale(1)');

    // 2. АНІМЕ-ФОН: ГЕНЕРАЦІЯ ЧАСТИНОК
    const bg = document.querySelector('.anime-background');
    if (bg) {
        for (let i = 0; i < 50; i++) {
            createParticle(bg);
        }
    }

    function createParticle(container) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Рандомний розмір, позиція та швидкість
        const size = Math.random() * 4 + 1 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = Math.random() * 10 + 5 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';

        container.appendChild(particle);
    }

    // 3. ПАРАЛАКС ФОНУ ЗА МИШКОЮ
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        const bg = document.querySelector('.anime-background');
        if (bg) {
            bg.style.transform = `translate(-${x * 30}px, -${y * 30}px)`; // Плавний рух
        }
    });

    // 4. ЛОГІКА РЕЄСТРАЦІЇ ТА ЗАХИСТУ
    const currentPage = window.location.pathname.split("/").pop();
    const isAuth = localStorage.getItem('isAuth');

    // Перевірка, чи ми на сторінці реєстрації
    const regForm = document.getElementById('regForm');
    if (regForm) {
        // Якщо вже залогінений — пускаємо далі
        if (isAuth) window.location.href = 'main.html';

        regForm.onsubmit = function(e) {
            e.preventDefault();
            const name = document.getElementById('username').value;
            const email = document.getElementById('email').value;

            // Створюємо юзера
            const user = { name, email, time: new Date().toLocaleTimeString() };
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            users.push(user);
            
            // Зберігаємо
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('isAuth', 'true');

            // Анімований редірект
            document.body.style.animation = 'boxAppear 0.5s reverse';
            setTimeout(() => window.location.href = 'main.html', 500);
        };
    } else {
        // Ми на захищеній сторінці (main або users)
        if (!isAuth) {
            // Жорстке викидання, якщо не залогінений
            alert('СПОЧАТКУ ПОТРІБНА РЕЄСТРАЦІЯ, СТАЛКЕР!');
            window.location.href = 'index.html';
        }
    }

    // 5. ЛОГІКА ТАБЛИЦІ (users.html)
    const tbody = document.getElementById('userTableBody');
    if (tbody) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        users.forEach(u => {
            const row = `<tr>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td style="color:var(--nature-neon)">${u.time}</td>
            </tr>`;
            tbody.innerHTML += row;
        });
    }
});

// Функція виходу
function logout() {
    localStorage.removeItem('isAuth');
    window.location.href = 'index.html';
}