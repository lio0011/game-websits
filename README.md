# 🎮 GameHub - 游戏介绍网站

一个简约现代风格的游戏介绍网站，包含用户登录/注册功能。

## 📁 项目结构

```
game-website/
├── index.html          # 首页
├── login.html          # 登录页面
├── register.html       # 注册页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # JavaScript 逻辑
├── images/             # 图片资源（可选）
└── README.md           # 项目说明
```

## 🚀 快速开始

### 方法 1：直接打开
直接在浏览器中打开 `index.html` 文件即可预览。

### 方法 2：使用本地服务器（推荐）

**使用 Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**使用 Node.js:**
```bash
npx serve .
# 或
npx http-server
```

**使用 PHP:**
```bash
php -S localhost:8000
```

然后在浏览器中访问 `http://localhost:8000`

## ✨ 功能特性

- 🎨 **简约现代设计** - 干净的界面，渐变色彩
- 📱 **响应式布局** - 适配手机、平板、桌面
- 🔐 **登录/注册** - 完整的用户认证界面
- 🎮 **游戏展示** - 精美的游戏卡片展示
- ⭐ **评分系统** - 游戏评分展示
- 🌊 **平滑滚动** - 流畅的页面导航体验

## 🛠️ 自定义

### 修改颜色
编辑 `css/style.css` 中的 CSS 变量：

```css
:root {
    --primary-color: #667eea;      /* 主色调 */
    --primary-dark: #5a67d8;       /* 主色深色 */
    --secondary-color: #764ba2;    /* 辅助色 */
}
```

### 添加新游戏
在 `index.html` 的 `.games-grid` 中添加新的 `.game-card`：

```html
<div class="game-card">
    <div class="game-image" style="background: linear-gradient(135deg, #颜色 1, #颜色 2);"></div>
    <div class="game-info">
        <h3>游戏名称</h3>
        <p class="game-genre">类型</p>
        <p class="game-desc">描述</p>
        <div class="game-rating">
            <span class="stars">★★★★☆</span>
            <span class="rating-score">4.5</span>
        </div>
    </div>
</div>
```

### 连接后端
当前版本使用前端模拟登录/注册。要连接真实后端：

1. 在 `js/main.js` 中修改 `initLoginForm` 和 `initRegisterForm` 函数
2. 使用 `fetch` 或 `XMLHttpRequest` 调用你的 API
3. 处理响应并更新 UI

示例：
```javascript
fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        // 登录成功
    }
});
```

## 📸 截图

网站采用渐变色彩设计：
- 导航栏：白色背景，固定顶部
- 英雄区域：紫色渐变背景
- 游戏卡片：白色卡片，悬停动画
- 登录/注册：居中卡片，简洁表单

## 🔜 后续扩展建议

- [ ] 添加游戏详情页面
- [ ] 实现真实用户认证系统
- [ ] 添加游戏搜索功能
- [ ] 添加用户评论系统
- [ ] 添加游戏分类筛选
- [ ] 添加用户收藏功能
- [ ] 集成社交媒体分享
- [ ] 添加暗色模式

## 📄 许可证

MIT License - 自由使用、修改和分发

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**享受你的游戏之旅！** 🎮
