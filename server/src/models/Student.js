import mongoose from 'mongoose'
import { CLASS_OPTIONS, STREAM_OPTIONS } from '../constants/studentOptions.js'

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    studentClass: {
      type: String,
      required: true,
      enum: CLASS_OPTIONS,
    },
    stream: {
      type: String,
      required: true,
      enum: STREAM_OPTIONS,
    },
    interests: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

export const Student = mongoose.model('Student', studentSchema)
