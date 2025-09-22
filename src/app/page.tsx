'use client'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-blue-200 px-4">
      <div className="bg-white p-8 rounded-xl shadow-xl text-center max-w-sm w-full">
        <div className="flex justify-center mb-4">
          <Image
            src="/order.jpg"
            alt="Profile"
            width={100}
            height={100}
            className="rounded-full border-4 border-blue-500"
          />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Shahzaib Hassan</h1>
        <p className="text-blue-600 text-sm mb-4">Full Stack Developer</p>
        <p className="text-gray-600 text-sm mb-6">
          Building web apps with React, Next.js & Node. Passionate about clean code & UI.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#" className="text-blue-500 hover:text-blue-700 transition">🌐</a>
          <a href="#" className="text-blue-500 hover:text-blue-700 transition">🐱</a>
          <a href="#" className="text-blue-500 hover:text-blue-700 transition">💼</a>
        </div>
      </div>
    </div>
  )
}
