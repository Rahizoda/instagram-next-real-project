'use client'

import Link from "next/link"

export default function NotFound() {
	return <>
	  <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
      <div className="text-center animate-fadeIn">
        <div className="text-6xl md:text-8xl text-red-500 font-bold mb-4 animate-bounce">
          404
        </div>
        <p className="text-xl md:text-2xl text-gray-700 mb-6">
          Not found !
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white text-sm md:text-base font-semibold rounded-full transition-all duration-300"
        >
          🔙 Go to Home
        </Link>
      </div>
    </div>
	</>
}
