import { useState } from 'react'
import { INTEREST_OPTIONS } from '../constants/studentOptions'

function InterestPicker({ selectedInterests, onChange }) {
  const [customInterest, setCustomInterest] = useState('')

  const customSelections = selectedInterests.filter(
    (interest) => !INTEREST_OPTIONS.includes(interest),
  )
  const allOptions = [...INTEREST_OPTIONS, ...customSelections]

  function toggleInterest(interest) {
    if (selectedInterests.includes(interest)) {
      onChange(selectedInterests.filter((item) => item !== interest))
    } else {
      onChange([...selectedInterests, interest])
    }
  }

  function addCustomInterest() {
    const interest = customInterest.trim()

    if (interest && !selectedInterests.includes(interest)) {
      onChange([...selectedInterests, interest])
    }

    setCustomInterest('')
  }

  function handleCustomKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      addCustomInterest()
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {allOptions.map((interest) => {
          const isSelected = selectedInterests.includes(interest)

          return (
            <button
              key={interest}
              type="button"
              onClick={() => toggleInterest(interest)}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-indigo-400'
              }`}
            >
              {interest}
            </button>
          )
        })}
      </div>

      <div className="flex gap-2">
        <input
          id="customInterest"
          type="text"
          value={customInterest}
          onChange={(event) => setCustomInterest(event.target.value)}
          onKeyDown={handleCustomKeyDown}
          placeholder="Add another interest"
          maxLength={40}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <button
          type="button"
          onClick={addCustomInterest}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Add
        </button>
      </div>
    </div>
  )
}

export default InterestPicker
