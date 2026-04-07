# AI客服智谱GLM-4.5-air部署说明

## 📋 已完成的修改

### 1. 后端 API (`api/chat.ts`)
- ✅ 替换 DeepSeek 为 智谱 GLM-4.5-air
- ✅ 使用官方 API 端点：`https://open.bigmodel.cn/api/paas/v4/chat/completions`
- ✅ 模型名称：`glm-4.5-air`
- ✅ 完善的错误处理和日志记录
- ✅ 移除了 axios 依赖，使用原生 fetch

### 2. 环境变量配置
- ✅ 创建了 `.env.example` 示例文件
- ✅ 更新了 `.env.local` 配置

## 🚀 获取智谱 API Key

1. **注册账号**
   - 访问 [智谱 AI 官网](https://open.bigmodel.cn/)
   - 点击"注册"，完成邮箱验证

2. **获取 API Key**
   - 登录后进入"控制台"
   - 在"API Key"页面创建新的 Key
   - 复制生成的 API Key

3. **配置环境变量**
   ```bash
   # 在项目根目录创建或编辑 .env.local 文件
   ZHIPU_API_KEY=你的API密钥
   ```

## 🧪 本地测试

### 1. 安装依赖（如果需要）
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 测试 API
使用 curl 测试：
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "你好，法式美甲多少钱？"}'
```

### 4. 使用 vercel dev 本地测试（推荐）
```bash
# 安装 vercel CLI
npm i -g vercel

# 本地预览
vercel dev
```

## 🌐 Vercel 部署

### 1. 上传代码到 Git
```bash
git add .
git commit -m "更新AI客服为智谱GLM-4.5-air"
git push origin main
```

### 2. 配置环境变量
1. 登录 [Vercel 控制台](https://vercel.com)
2. 选择项目
3. 进入 "Settings" → "Environment Variables"
4. 添加新的环境变量：
   - **Key**: `ZHIPU_API_KEY`
   - **Value**: 你的智谱 API Key
   - **Environment**: Production, Preview, Development

### 3. 部署项目
```bash
# 通过 Vercel CLI
vercel --prod

# 或通过 Git 触发自动部署
git push origin main
```

## 🔧 故障排除

### 常见错误

1. **API Key 错误**
   ```
   error: "Zhipu AI API key not configured"
   ```
   - 检查 `.env.local` 文件中的 `ZHIPU_API_KEY` 是否正确
   - 确保在 Vercel 控制台也配置了环境变量

2. **网络连接问题**
   ```
   error: "No response from AI service"
   ```
   - 检查网络连接
   - 确认 API Key 是否有效

3. **响应格式错误**
   ```
   error: "Invalid response from Zhipu AI"
   ```
   - 检查 API 请求格式
   - 查看 vercel 日志了解详情

### 查看日志
```bash
# 本地开发
npm run dev

# Vercel 项目日志
# 在 Vercel 控制台点击 "Logs" 查看
```

## 💡 提示

- 智谱 GLM-4.5-air 是免费的，但有调用频率限制
- 如需更高性能，可升级到付费模型
- 前端 ChatWidget 组件无需修改，保持兼容性

## 📞 技术支持

- 智谱 AI 文档：https://open.bigmodel.cn/
- Vercel 文档：https://vercel.com/docs
- 问题反馈：通过项目 issue 提交