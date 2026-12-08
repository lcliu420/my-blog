# 批评小笨蛋的空间

个人技术博客，使用 VitePress 记录 Java 后端和 Agent 开发笔记。

[访问个人博客](https://my-blog-2qs.pages.dev/)

## 本地预览

在 Windows PowerShell 中进入博客仓库。首次安装或依赖更新后运行 `npm.cmd ci`。

```powershell
Set-Location -LiteralPath 'F:\code\git\my-blog'
npm.cmd ci
npm.cmd run docs:dev
```

用浏览器打开终端显示的本地网址。按 `Ctrl+C` 停止开发服务器。

## 更新与提交

### 1. 进入项目，检查改动

```powershell
Set-Location -LiteralPath 'F:\code\git\my-blog'
git status --short --branch
git diff
```

### 2. 构建验证

```powershell
npm.cmd run docs:build
```

### 3. 暂存并核对

```powershell
git add -A -- docs README.md
git diff --cached --name-status
git diff --cached
```

这会暂存博客内容及 README 的新增、修改和删除。列表里的 `A`、`M`、`D` 分别表示新增、修改和删除。确认待提交列表后再继续。

### 4. 提交到本地 Git

```powershell
git commit -m "更新博客内容"
```

可以把引号中的文字换成本次改动的说明。

### 5. 推送到 GitHub

确认 `git status --short --branch` 显示当前在 `main` 分支后执行。

```powershell
git push origin main
```

## Java 并发编程笔记

目录和章节描述在 `docs/notes/java-backend/concurrency/chapters.json`，实际阅读页面在 `docs/public/notes/java-backend/concurrency/`。新增章节时，将 HTML 放在阅读页面目录，并同步更新目录数据和相邻文章的跳转链接。
