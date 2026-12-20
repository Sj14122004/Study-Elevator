import { Student } from '../models/Student.js'
import { escapeRegex } from '../utils/escapeRegex.js'
import { HttpError } from '../utils/HttpError.js'

export async function getAllStudents(request, response) {
  const { search, studentClass, stream } = request.filters
  const query = {}

  if (search) {
    query.name = { $regex: escapeRegex(search), $options: 'i' }
  }

  if (studentClass) {
    query.studentClass = studentClass
  }

  if (stream) {
    query.stream = stream
  }

  const students = await Student.find(query).sort({ createdAt: -1 })
  response.json(students)
}

export async function getStudentById(request, response) {
  const student = await Student.findById(request.params.id)

  if (!student) {
    throw new HttpError(404, 'Student not found')
  }

  response.json(student)
}

export async function createStudent(request, response) {
  const student = await Student.create(request.body)
  response.status(201).json(student)
}

export async function updateStudent(request, response) {
  const student = await Student.findByIdAndUpdate(request.params.id, request.body, {
    returnDocument: 'after',
    runValidators: true,
  })

  if (!student) {
    throw new HttpError(404, 'Student not found')
  }

  response.json(student)
}

export async function deleteStudent(request, response) {
  const student = await Student.findByIdAndDelete(request.params.id)

  if (!student) {
    throw new HttpError(404, 'Student not found')
  }

  response.status(204).end()
}
