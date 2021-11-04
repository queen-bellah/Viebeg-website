import React from "react"
import {
  ArrowDownIcon,
} from '@heroicons/react/outline'

export default function fullScreen ({imgUrl, title, description}) {
  return (
        <div>
          {/* Hero card */}
          <div className="relative lg:overflow-hidden">
            <div className="pt-10 bg-gray-900 sm:pt-16 py-12 lg:py-0.5 lg:pt-8 lg:pb-14">
              <div className="mx-auto max-w-7xl lg:px-8">
                <div className="absolute inset-0">
                  <img
                    className="h-full w-full object-cover"
                    src={imgUrl}
                    alt="People working on laptops"
                  />
                  <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-60" />
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-44 sm:px-6 lg:px-8">
                  <h1 className="lg:max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-5xl">{title}</h1>
                  <p className="mt-6 text-xl text-indigo-100 max-w-3xl">
                    {description}
                  </p>
                </div>

                <div className="relative max-w-7xl mx-auto text-center text-white">
                  <a href={`#serviceBody`}><ArrowDownIcon className="block text-white animate-bounce w-6 h-6 mx-auto" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
  )
}
