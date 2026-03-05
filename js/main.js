// GameHub 主要 JavaScript 文件

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 GameHub 已加载');

    // 初始化登录表单
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        initLoginForm(loginForm);
    }

    // 初始化注册表单
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        initRegisterForm(registerForm);
    }

    // 平滑滚动
    initSmoothScroll();

    // 导航栏滚动效果
    initNavbarScroll();
});

// 登录表单处理
function initLoginForm(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const messageEl = document.getElementById('loginMessage');

        // 简单验证
        if (!email || !password) {
            showMessage(messageEl, '请填写所有字段', 'error');
            return;
        }

        // 模拟登录（实际项目中需要连接后端）
        console.log('登录尝试:', { email, password });
        
        // 模拟 API 调用
        setTimeout(() => {
            // 这里可以添加真实的登录逻辑
            showMessage(messageEl, '登录成功！正在跳转...', 'success');
            
            // 模拟跳转
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 1000);
    });
}

// 注册表单处理
function initRegisterForm(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = form.querySelector('input[name="terms"]').checked;
        const messageEl = document.getElementById('registerMessage');

        // 验证
        if (!username || !email || !password || !confirmPassword) {
            showMessage(messageEl, '请填写所有字段', 'error');
            return;
        }

        if (password.length < 8) {
            showMessage(messageEl, '密码长度至少为 8 位', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showMessage(messageEl, '两次输入的密码不一致', 'error');
            return;
        }

        if (!terms) {
            showMessage(messageEl, '请同意服务条款和隐私政策', 'error');
            return;
        }

        // 模拟注册（实际项目中需要连接后端）
        console.log('注册尝试:', { username, email, password });
        
        // 模拟 API 调用
        setTimeout(() => {
            // 这里可以添加真实的注册逻辑
            showMessage(messageEl, '注册成功！正在跳转到登录页面...', 'success');
            
            // 模拟跳转
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        }, 1000);
    });
}

// 显示消息
function showMessage(element, text, type) {
    element.textContent = text;
    element.className = 'message ' + type;
    
    // 3 秒后自动隐藏
    setTimeout(() => {
        element.className = 'message';
        element.textContent = '';
    }, 5000);
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navbarHeight = 70;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 导航栏滚动效果
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });
}

// 工具函数：存储用户数据（本地存储）
function saveUserData(key, value) {
    try {
        localStorage.setItem('gamehub_' + key, JSON.stringify(value));
    } catch (e) {
        console.error('保存数据失败:', e);
    }
}

// 工具函数：获取用户数据
function getUserData(key) {
    try {
        const data = localStorage.getItem('gamehub_' + key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('读取数据失败:', e);
        return null;
    }
}

// 工具函数：检查用户是否已登录
function isLoggedIn() {
    const user = getUserData('user');
    return user !== null;
}

// 工具函数：退出登录
function logout() {
    localStorage.removeItem('gamehub_user');
    window.location.href = 'login.html';
}

// 导出函数供其他模块使用
window.GameHub = {
    saveUserData,
    getUserData,
    isLoggedIn,
    logout,
    showMessage
};
