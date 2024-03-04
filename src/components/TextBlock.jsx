import React from "react"

const TextBlock = ({ text }) => (
  <div className="relative py-16 bg-blue-50 text-center overflow-hidden">
    <div className="relative px-4 sm:px-6 lg:px-8">
      <div className="prose prose-indigo prose-lg space-y-6 text-gray-500 mx-auto">
        <p>{text}</p>
      </div>
    </div>
  </div>
)

export default TextBlock
