// Simple API handler for Zhipu AI
const handler = async (req, res) => {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
    const { message } = body

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message format' })
    }

    const zhipuApiKey = process.env.ZHIPU_API_KEY

    if (!zhipuApiKey) {
      console.error('Zhipu API key not configured')
      return res.status(500).json({ error: 'Zhipu AI API key not configured' })
    }

    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${zhipuApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'glm-4.6v-flashx',
        messages: [
          {
            role: 'system',
            content: '你是一个专业的美甲服务助手，了解各种美甲风格、价格和服务内容。请用友好、专业的语气回答用户问题，提供准确的美甲相关信息。'
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 1024
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('Zhipu API error:', response.status, errorData)
      return res.status(500).json({
        error: 'Zhipu AI API request failed',
        details: errorData.error?.message || `HTTP ${response.status}`
      })
    }

    const data = await response.json()

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Invalid Zhipu API response:', data)
      return res.status(500).json({ error: 'Invalid response from Zhipu AI' })
    }

    return res.status(200).json({
      response: data.choices[0].message.content,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return res.status(500).json({
      error: 'Internal server error',
      details: error?.message || String(error)
    })
  }
}

export default handler