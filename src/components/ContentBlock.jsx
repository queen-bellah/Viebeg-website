import React from "react"
import clsx from "clsx"

import Container from "./Container"
import Button from "./Button"

const ContentBlock = ({ title, children, image, link, reverse }) => (
  <div className={clsx(reverse && "bg-light-blue", "py-16 relative")}>
    <Container
      className={clsx(
        "flex flex-col items-center space-y-4 justify-between gap-8 md:gap-x-20 md:flex-row",
        reverse && "md:flex-row-reverse"
      )}
    >
      <div className="grow md:basis-2/3 lg:basis-auto lg:shrink">
        <div className="space-y-4 text-gray-600 md:text-lg">
          <h2 className="text-black font-bold text-3xl tracking-tight leading-tight">
            {title}
          </h2>
          {children}
          <Button className="!mt-8 py-3" {...link}></Button>
        </div>
      </div>
      <img
        width={550}
        height={442}
        {...image}
        className="object-cover rounded-xl h-60 basis-1/3 md:h-[442px] lg:shrink-0 lg:basis-1/2"
      />
    </Container>
  </div>
)

export default ContentBlock
