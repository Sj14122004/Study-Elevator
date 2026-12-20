import mongoose from 'mongoose'

export function validateId(request, response, next) {
  if (!mongoose.isValidObjectId(request.params.id)) {
    return response.status(400).json({ message: 'Invalid student id' })
  }

  next()
}
