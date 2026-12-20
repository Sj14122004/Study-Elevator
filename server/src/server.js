import app from './app.js'
import { connectToDatabase } from './config/database.js'

const port = process.env.PORT || 5000

async function startServer() {
  try {
    await connectToDatabase(process.env.MONGODB_URI)
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()
