import React from "react"
import { StaticImage } from "gatsby-plugin-image"

export default function withImage ({imgUrl, title, description}) {
    return (
      <div className="relative">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover"
            src={imgUrl}
            alt=""
          />
          <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-60" aria-hidden="true" />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-48 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 text-xl text-indigo-100 max-w-3xl">
            {description}
          </p>
        </div>
      </div>
    )
  }
  