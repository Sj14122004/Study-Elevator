import { CLASS_OPTIONS, STREAM_OPTIONS } from '../constants/studentOptions'

const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]*$/

export function validateStudent(student) {
  const errors = {}
  const name = student.name.trim()

  if (!name) {
    errors.name = 'Student name is required'
  } else if (name.length < 2 || name.length > 60) {
    errors.name = 'Name must be between 2 and 60 characters'
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = 'Name can only contain letters, spaces, dots, hyphens and apostrophes'
  }

  if (!CLASS_OPTIONS.includes(student.studentClass)) {
    errors.studentClass = 'Please choose a class'
  }

  if (!STREAM_OPTIONS.includes(student.stream)) {
    errors.stream = 'Please choose a stream'
  }

  if (student.interests.length === 0) {
    errors.interests = 'Choose at least one area of interest'
  }

  return errors
}
