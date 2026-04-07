# 智谱AI客服快速部署指南

## 🚀 快速开始

### 1. 获取API Key
访问 [https://open.bigmodel.cn/](https://open.bigmodel.cn/) 注册并获取API Key

### 2. 配置环境变量
```bash
# 复制示例文件
cp .env.example .env.local

# 编辑 .env.local，填入你的API Key
ZHIPU_API_KEY=sk-your-api-key-here
```

### 3. 本地运行
```bash
npm install
npm run dev
# 访问 http://localhost:5173/
```

### 4. Vercel部署
1. 上传代码到Git
2. 在Vercel控制台添加环境变量 `ZHIPU_API_KEY`
3. 重新部署

## 📁 修改的文件

- `api/chat.ts` - 更新为智谱API
- `.env.local` - 环境变量配置
- `.env.example` - 示例配置
- `智谱API部署说明.md` - 详细文档

## 💡 测试AI客服

点击右下角聊天按钮，输入：
- "法式美甲多少钱？"
- "有什么推荐的美甲风格？"
- "如何预约服务？"

## ⚡ 注意事项

- 确保API Key有效且有足够额度
- 前端无需修改，直接使用
- 首次部署可能需要1-2分钟生效