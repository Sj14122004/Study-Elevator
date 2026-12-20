export function errorHandler(error, request, response, next) {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ message: 'Request body must be valid JSON' })
  }

  if (error.name === 'ValidationError') {
    return response.status(400).json({ message: error.message })
  }

  const statusCode = error.statusCode || 500

  if (statusCode === 500) {
    console.error(error)
    return response.status(500).json({ message: 'Something went wrong on the server' })
  }

  response.status(statusCode).json({ message: error.message })
}
