import { z } from 'zod'
import { CLASS_OPTIONS, STREAM_OPTIONS } from '../constants/studentOptions.js'

const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]*$/

function removeDuplicates(list) {
  return [...new Set(list)]
}

export const studentSchema = z.object({
  name: z
    .string({ error: 'Student name is required' })
    .trim()
    .min(2, 'Name must be between 2 and 60 characters')
    .max(60, 'Name must be between 2 and 60 characters')
    .regex(NAME_PATTERN, 'Name can only contain letters, spaces, dots, hyphens and apostrophes'),

  studentClass: z.enum(CLASS_OPTIONS, {
    error: `Class must be one of: ${CLASS_OPTIONS.join(', ')}`,
  }),

  stream: z.enum(STREAM_OPTIONS, {
    error: `Stream must be one of: ${STREAM_OPTIONS.join(', ')}`,
  }),

  interests: z
    .array(
      z
        .string({ error: 'Each interest must be text' })
        .trim()
        .min(1, 'Interests cannot be empty')
        .max(40, 'Each interest must be 40 characters or less'),
      { error: 'Areas of interest must be a list' },
    )
    .min(1, 'Choose at least one area of interest')
    .max(20, 'You can add up to 20 areas of interest')
    .transform(removeDuplicates),
})

export const studentFiltersSchema = z.object({
  search: z
    .string({ error: 'Search must be text' })
    .trim()
    .max(60, 'Search must be 60 characters or less')
    .optional(),

  studentClass: z
    .enum(CLASS_OPTIONS, {
      error: `Class must be one of: ${CLASS_OPTIONS.join(', ')}`,
    })
    .optional(),

  stream: z
    .enum(STREAM_OPTIONS, {
      error: `Stream must be one of: ${STREAM_OPTIONS.join(', ')}`,
    })
    .optional(),
})
