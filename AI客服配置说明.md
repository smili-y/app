# AI智能客服功能配置说明

## 环境变量配置

### 1. 获取DeepSeek API Key
- 访问 [DeepSeek官网](https://deepseek.com)
- 注册账号并登录
- 在控制台获取API Key

### 2. 配置环境变量
在项目根目录创建 `.env.local` 文件，添加以下内容：

```env
# DeepSeek API Key
VITE_DEEPSEEK_API_KEY=您的DeepSeek API Key

# 开发环境配置
NODE_ENV=development

# API基础URL
VITE_API_BASE_URL=/api
```

### 3. 安装依赖
```bash
npm install axios
```

## 部署到Vercel

### 1. Vercel配置
项目已包含 `vercel.json` 配置文件，自动处理Serverless Functions。

### 2. 部署步骤
1. 登录Vercel控制台
2. 导入项目
3. 在环境变量中设置：
   - `VITE_DEEPSEEK_API_KEY`：您的DeepSeek API Key
4. 部署项目

## 功能说明

### 前端功能
- 📱 浮动聊天按钮（右下角）
- 💬 聊天对话框（粉色主题，毛玻璃效果）
- ⌨️ 支持Enter键发送消息
- 🤖 AI智能回复

### 后端功能
- 🚀 Vercel Serverless Functions
- 🔒 安全的API Key管理
- 📝 错误处理和日志记录
- 📡 DeepSeek API集成

## 使用示例

### 用户可以询问：
- "法式美甲多少钱？"
- "你们有上门服务吗？"
- "美甲师都有哪些风格？"
- "如何预约服务？"

### AI客服特点：
- 24/7在线服务
- 专业美甲知识
- 友好交互体验
- 快速响应

## 注意事项

1. **API Key安全**：不要在公共仓库提交包含API Key的文件
2. **错误处理**：网络问题会显示友好的错误提示
3. **消息限制**：单次消息建议不超过1024个字符
4. **响应时间**：AI回复可能需要1-3秒

## 技术栈
- React + Vite
- Tailwind CSS
- Vercel Serverless Functions
- DeepSeek API
- TypeScript

## 调试和测试
1. 本地运行：`npm run dev`
2. 测试API：访问 `/api/chat` 端点
3. 检查浏览器控制台错误
4. 验证AI响应

如需进一步定制或功能扩展，请随时联系。