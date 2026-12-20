import mongoose from 'mongoose'

export async function connectToDatabase(databaseUrl) {
  if (!databaseUrl) {
    throw new Error('MONGODB_URI is missing. Add it to server/.env')
  }

  await mongoose.connect(databaseUrl)
  console.log('Connected to MongoDB')
}
