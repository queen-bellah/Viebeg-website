import React from "react"
import Container from "../Container"
import clsx from "clsx"
import { navigate } from "gatsby"

const SIZES = {
  xl: "max-w-3xl",
  lg: "max-w-2xl",
  default: "max-w-xl",
}

export default function Hero({
  imgUrl,
  title,
  description,
  containerWidth = "default",
}) {
  return (
    <div className="relative">
      <Container>
        <button
          onClick={() => navigate(-1)}
          className="text-white text-lg hover:underline font-medium absolute top-28 z-10"
        >
          &#8592; Go back
        </button>
        <div className="absolute inset-0">
          <img className="w-full h-full object-cover" src={imgUrl} alt="" />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight-blue-950/40 to-midnight-blue-950/80 mix-blend-multiply" />
        </div>
        <div className="relative max-w-7xl mx-auto pb-16 pt-40 md:pb-24 md:pt-52 lg:pb-32 lg:pt-80 xl:pb-36 xl:pt-96">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p
            className={clsx(
              "mt-5 md:text-xl text-midnight-blue-50/90",
              SIZES[containerWidth],
            )}
          >
            {description}
          </p>
        </div>
      </Container>
    </div>
  )
}
