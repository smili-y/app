// Simple test for vercel dev
const testAPI = async () => {
  try {
    console.log('Testing API at http://localhost:3000/api/chat...')

    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: '你好' })
    })

    console.log('Response status:', response.status)
    console.log('Response headers:', Object.fromEntries(response.headers))

    if (response.ok) {
      const data = await response.json()
      console.log('Response data:', data)
    } else {
      const error = await response.text()
      console.log('Error:', error)
    }
  } catch (error) {
    console.error('Test failed:', error)
  }
}

testAPI()