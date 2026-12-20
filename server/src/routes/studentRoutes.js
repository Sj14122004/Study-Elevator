import { Router } from 'express'
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
} from '../controllers/studentController.js'
import { validateBody, validateQuery } from '../middleware/validate.js'
import { validateId } from '../middleware/validateId.js'
import { studentFiltersSchema, studentSchema } from '../validators/studentValidator.js'

const router = Router()

router.get('/', validateQuery(studentFiltersSchema), getAllStudents)
router.post('/', validateBody(studentSchema), createStudent)
router.get('/:id', validateId, getStudentById)
router.put('/:id', validateId, validateBody(studentSchema), updateStudent)
router.delete('/:id', validateId, deleteStudent)

export default router
