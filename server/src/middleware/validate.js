function getFieldErrors(issues) {
  const errors = {}

  for (const issue of issues) {
    const field = issue.path[0] ?? 'request'

    if (!errors[field]) {
      errors[field] = issue.message
    }
  }

  return errors
}

export function validateBody(schema) {
  return (request, response, next) => {
    const result = schema.safeParse(request.body ?? {})

    if (!result.success) {
      return response.status(400).json({
        message: 'Please fix the highlighted fields',
        errors: getFieldErrors(result.error.issues),
      })
    }

    request.body = result.data
    next()
  }
}

export function validateQuery(schema) {
  return (request, response, next) => {
    const result = schema.safeParse(request.query)

    if (!result.success) {
      return response.status(400).json({
        message: 'Invalid search or filter values',
        errors: getFieldErrors(result.error.issues),
      })
    }

    request.filters = result.data
    next()
  }
}
