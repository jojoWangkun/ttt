// 创建星空背景
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // 随机大小
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // 随机位置
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 100}vh`;
        
        // 随机闪烁动画
        const duration = Math.random() * 5 + 2;
        star.style.setProperty('--twinkle-duration', `${duration}s`);
        
        // 随机延迟
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        starsContainer.appendChild(star);
    }
}

// 初始化页面
function init() {
    createStars();
    loadSavedMessages();
    setupEventListeners();
}

// 设置事件监听器
function setupEventListeners() {
    const form = document.getElementById('messageForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveMessage();
    });
}

// 保存消息到本地存储
function saveMessage() {
    const yourName = document.getElementById('yourName').value.trim();
    const recipientName = document.getElementById('recipientName').value.trim();
    const messageContent = document.getElementById('messageContent').value.trim();
    
    if (!messageContent) {
        alert('请输入祝福语内容');
        return;
    }
    
    const message = {
        id: Date.now(),
        yourName: yourName || '匿名',
        recipientName: recipientName || '亲爱的',
        content: messageContent,
        timestamp: new Date().toISOString()
    };
    
    // 从本地存储获取现有消息
    let messages = JSON.parse(localStorage.getItem('qixiMessages') || '[]');
    messages.push(message);
    
    // 保存回本地存储
    localStorage.setItem('qixiMessages', JSON.stringify(messages));
    
    // 更新UI
    addMessageToDOM(message);
    renderSavedMessages();
    
    // 重置表单
    document.getElementById('messageForm').reset();
}

// 将消息添加到DOM并执行动画
function addMessageToDOM(message) {
    const container = document.getElementById('messageContainer');
    const messageEl = document.createElement('div');
    
    // 构建消息HTML
    let messageHTML = `<div class="px-4 py-3 rounded-lg shadow-lg bg-white/10 backdrop-blur-sm border border-white/20 transform rotate-${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random() * 10) + 2}">`;
    if (message.yourName && message.recipientName) {
        messageHTML += `<p class="font-love text-accent text-lg">${message.yourName} 对 ${message.recipientName} 说：</p>`;
    }
    messageHTML += `<p class="text-white">${message.content}</p></div>`;
    
    messageEl.innerHTML = messageHTML;
    messageEl.classList.add('message');
    
    // 随机水平位置
    const leftPos = Math.random() * 80 + 10; // 10% to 90%
    messageEl.style.left = `${leftPos}%`;
    
    // 随机动画持续时间 (8-15秒)
    const duration = Math.random() * 7 + 8;
    messageEl.style.setProperty('--fly-duration', `${duration}s`);
    
    // 随机颜色
    const colors = ['text-pink-200', 'text-purple-200', 'text-yellow-200', 'text-blue-200', 'text-white'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    messageEl.querySelector('p:last-child').classList.add(randomColor);
    
    container.appendChild(messageEl);
    
    // 动画结束后移除元素
    setTimeout(() => {
        messageEl.remove();
    }, duration * 1000);
}

// 加载并渲染保存的消息
function loadSavedMessages() {
    renderSavedMessages();
    
    // 让所有保存的消息都飘一遍
    const messages = JSON.parse(localStorage.getItem('qixiMessages') || '[]');
    messages.forEach((message, index) => {
        // 错开时间显示
        setTimeout(() => {
            addMessageToDOM(message);
        }, index * 1000);
    });
}

// 渲染保存的消息列表
function renderSavedMessages() {
    const container = document.getElementById('savedMessages');
    const messages = JSON.parse(localStorage.getItem('qixiMessages') || '[]');
    
    // 清空容器
    container.innerHTML = '';
    
    if (messages.length === 0) {
        container.innerHTML = '<p class="text-center italic">暂无保存的祝福</p>';
        return;
    }
    
    // 只显示最近的5条
    const recentMessages = messages.slice(-5).reverse();
    
    recentMessages.forEach(message => {
        const messageEl = document.createElement('div');
        messageEl.className = 'p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors';
        
        let content = '';
        if (message.yourName && message.recipientName) {
            content += `<p class="text-accent text-sm"><strong>${message.yourName}</strong> 对 <strong>${message.recipientName}</strong> 说：</p>`;
        }
        content += `<p class="text-white truncate">${message.content}</p>`;
        
        messageEl.innerHTML = content;
        container.appendChild(messageEl);
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
    