import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  page: number
  setPage: (p: number) => void
  hasNext: boolean
  hasPrev: boolean
}

export const Pagination: React.FC<Props> = ({ page, setPage, hasNext, hasPrev }) => {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <button
        onClick={() => setPage(page - 1)}
        disabled={!hasPrev}
        className={`flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-700 font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:bg-gray-50 ${
          !hasPrev ? 'opacity-50 cursor-not-allowed hover:shadow-md' : ''
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Prev</span>
      </button>

      <div className="px-5 py-2 rounded-full bg-black text-white font-semibold shadow-lg text-sm tracking-wide select-none">
        Page {page}
      </div>

      <button
        onClick={() => setPage(page + 1)}
        disabled={!hasNext}
        className={`flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-700 font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:bg-gray-50 ${
          !hasNext ? 'opacity-50 cursor-not-allowed hover:shadow-md' : ''
        }`}
      >
        <span>Next</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}
