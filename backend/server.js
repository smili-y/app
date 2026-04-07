const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 智谱 AI 聊天接口
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Invalid message format' });
  }

  const apiKey = process.env.ZHIPU_API_KEY;
  if (!apiKey) {
    console.error('ZHIPU_API_KEY not set');
    return res.status(500).json({ error: 'ZHIPU_API_KEY not configured' });
  }

  try {
    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-4.6v-flashx',   // ← 使用你指定的模型
        messages: [
          {
            role: 'system',
            content: '你是一个专业的美甲服务助手，了解各种美甲风格、价格和服务内容。请用友好、专业的语气回答用户问题，提供准确的美甲相关信息。'
          },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || '抱歉，我暂时无法回答。';
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Error calling Zhipu API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});