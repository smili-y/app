# Vercel API 修复指南

## 已修复的问题

### 1. vercel.json 配置错误 ✅
**原问题**：使用了 `@vercel/static-build` 导致运行前端而不是后端API

**修复后**：
- 正确配置了 `@vercel/node` 运行时
- 指定了正确的API文件路径 `api/chat.test.js`
- 添加了 `nodejs18.x` 运行时

### 2. API 文件格式错误 ✅
**原问题**：默认导出格式不正确

**修复后**：使用了正确的 `export default async function handler(req, res)`

### 3. 测试API创建 ✅
创建了 `api/chat.test.js` 用于测试基本功能

### 4. 前端调用路径修改 ✅
临时修改为调用 `/api/chat.test` 进行测试

## 现在可以使用的命令

### 1. 启动开发环境
```bash
cd E:\vscode\nail-app
npx vercel dev
```

### 2. 测试API
打开浏览器访问：`http://localhost:3000/public/test-chat.html`
或直接测试API：
```bash
curl -X POST http://localhost:3000/api/chat.test -H "Content-Type: application/json" -d '{"message": "你好"}'
```

### 3. 验证环境变量
确保 `.env.local` 文件存在且包含：
```
ZHIPU_API_KEY=your_api_key_here
```

## 如果仍然失败，请检查：

1. **确保已登录Vercel**：
   ```bash
   npx vercel login
   ```

2. **初始化项目**（第一次使用）：
   ```bash
   npx vercel --version
   npx vercel init
   ```

3. **检查端口占用**：
   ```bash
   netstat -ano | findstr :3000
   ```

## 测试步骤

1. 运行 `npx vercel dev`
2. 看到 "Vercel Dev Mode" 输出（不是Vite）
3. 看到 "api/chat.test" 注册信息
4. 浏览器访问测试页面

## 完全修复方案（当测试通过后）

1. 将 `api/chat.test.js` 重命名为 `api/chat.js`（覆盖原文件）
2. 将前端调用改回 `/api/chat`
3. 确保环境变量 `ZHIPU_API_KEY` 已正确设置
4. 删除测试版本文件