# 美甲服务AI客服本地测试指南

## 环境设置

### 1. 安装依赖
```bash
npm install
```

### 2. 配置API密钥
创建 `.env.local` 文件，添加你的智谱AI API密钥：
```
ZHIPU_API_KEY=your_api_key_here
```

### 3. 启动本地Vercel环境
```bash
npx vercel dev
```

### 4. 访问测试界面
打开浏览器访问：`http://localhost:3000/public/test-chat.html`

## 测试功能

1. 在测试界面中输入美甲相关的问题
2. 点击"发送"按钮或按Enter键
3. 查看AI客服的回复

## 支持的测试场景

- 美甲服务咨询
- 价格询问
- 风格推荐
- 预约安排
- 产品介绍

## 注意事项

1. 确保 `.env.local` 文件已正确配置API密钥
2. 如果遇到CORS问题，可以尝试使用 `npx vercel dev --cors`