# 🚀 网站部署指南

让你的游戏网站可以通过网络链接直接访问！以下是 **3 种免费方案**，任选其一即可。

---

## 方案一：Netlify Drop（最简单 ⭐ 推荐）

**无需安装任何工具，5 分钟搞定！**

### 步骤：

1. **访问 Netlify**
   - 打开 https://app.netlify.com/drop

2. **拖拽上传**
   - 把整个 `game-website` 文件夹拖到网页上的上传区域

3. **获取链接**
   - 上传完成后，Netlify 会生成一个类似 `https://xxx-xxx-xxx.netlify.app` 的链接
   - 你的网站已经上线了！🎉

4. **（可选）自定义域名**
   - 注册 Netlify 账号后可以绑定自己的域名

### 优点：
- ✅ 无需安装任何软件
- ✅ 无需注册账号（临时部署）
- ✅ 完全免费
- ✅ 自动生成 HTTPS 链接

---

## 方案二：Vercel 部署

**专业选择，性能更好**

### 方法 A：网页上传（无需命令行）

1. **访问 Vercel**
   - 打开 https://vercel.com/new

2. **注册/登录**
   - 使用 GitHub、GitLab 或邮箱注册

3. **导入项目**
   - 点击 "Add New Project"
   - 选择 "Upload" 上传 `game-website` 文件夹

4. **部署**
   - 点击 "Deploy" 按钮
   - 等待 1-2 分钟，获得类似 `https://xxx.vercel.app` 的链接

### 方法 B：使用命令行（需要 Node.js）

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 进入项目目录
cd C:\Users\Administrator\clawd\game-website

# 3. 登录 Vercel
vercel login

# 4. 部署
vercel

# 5. 生产环境部署
vercel --prod
```

### 优点：
- ✅ 全球 CDN 加速
- ✅ 自动 HTTPS
- ✅ 免费套餐足够用
- ✅ 支持自定义域名

---

## 方案三：GitHub Pages

**适合开发者，完全免费**

### 步骤：

1. **安装 Git**（如果没有）
   - 下载：https://git-scm.com/download/win

2. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 创建新仓库，例如 `game-website`

3. **上传代码**
   ```bash
   cd C:\Users\Administrator\clawd\game-website
   
   git init
   git add .
   git commit -m "Initial commit"
   
   # 替换为你的 GitHub 用户名和仓库名
   git remote add origin https://github.com/你的用户名/game-website.git
   git push -u origin main
   ```

4. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 `main` 分支
   - 点击 Save

5. **获取链接**
   - 几分钟后，网站地址：`https://你的用户名.github.io/game-website/`

### 优点：
- ✅ 完全免费
- ✅ 版本控制
- ✅ 适合长期维护

---

## 📊 方案对比

| 方案 | 难度 | 速度 | 是否需要账号 | 推荐场景 |
|------|------|------|-------------|---------|
| **Netlify Drop** | ⭐ 最简单 | 5 分钟 | 否（临时） | 快速分享、测试 |
| **Vercel** | ⭐⭐ 简单 | 10 分钟 | 是 | 生产环境、最佳性能 |
| **GitHub Pages** | ⭐⭐⭐ 中等 | 15 分钟 | 是 | 开发者、长期项目 |

---

## 🎯 我的建议

- **只是想快速分享** → 用 **Netlify Drop**（方案一）
- **想要稳定长期运营** → 用 **Vercel**（方案二）
- **你是开发者/学生** → 用 **GitHub Pages**（方案三）

---

## 🔗 部署后的链接格式

- **Netlify**: `https://xxx-xxx-xxx.netlify.app`
- **Vercel**: `https://xxx.vercel.app`
- **GitHub Pages**: `https://用户名.github.io/仓库名/`

---

## ❓ 常见问题

**Q: 部署后链接打不开？**
A: 检查是否所有文件都上传了，特别是 `index.html` 必须在根目录。

**Q: 图片/样式不显示？**
A: 确保 CSS 和 JS 文件路径正确（本项目使用相对路径，应该没问题）。

**Q: 可以绑定自己的域名吗？**
A: 可以！三个平台都支持自定义域名（需要你有域名）。

**Q: 免费套餐有限制吗？**
A: 对于小型网站完全够用：
- Netlify: 100GB 流量/月
- Vercel: 100GB 流量/月
- GitHub Pages: 100GB 流量/月

---

## 🆘 需要帮助？

如果部署过程中遇到问题，可以告诉我，我会帮你解决！

祝你部署顺利！🎉
