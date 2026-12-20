import { useEffect, useState } from 'react'
import {
  createStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from '../services/studentApi'

export function useStudents({ search, studentClass, stream }) {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let isLatestRequest = true

    getStudents({ search, studentClass, stream })
      .then((foundStudents) => {
        if (isLatestRequest) {
          setStudents(foundStudents)
          setLoadError('')
        }
      })
      .catch((error) => {
        if (isLatestRequest) {
          setLoadError(error.message)
        }
      })
      .finally(() => {
        if (isLatestRequest) {
          setIsLoading(false)
        }
      })

    return () => {
      isLatestRequest = false
    }
  }, [search, studentClass, stream, reloadCount])

  function reloadStudents() {
    setReloadCount((count) => count + 1)
  }

  function retryLoading() {
    setIsLoading(true)
    setLoadError('')
    reloadStudents()
  }

  async function addStudent(details) {
    await createStudent(details)
    reloadStudents()
  }

  async function editStudent(id, details) {
    await updateStudent(id, details)
    reloadStudents()
  }

  async function removeStudent(id) {
    await deleteStudent(id)
    reloadStudents()
  }

  return {
    students,
    isLoading,
    loadError,
    retryLoading,
    addStudent,
    editStudent,
    removeStudent,
  }
}
