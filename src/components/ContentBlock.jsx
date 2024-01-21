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
      <div className="grow md:basis-3/3 md:grow lg:shrink">
        <div className="text-center max-w-sm mx-auto space-y-6 text-gray-600 md:text-left md:max-w-none md:mx-0 md:text-lg">
          <h2 className="text-black font-bold text-2xl tracking-tight leading-tight md:text-3xl">
            {title}
          </h2>
          <div className="space-y-4 text-left">{children}</div>
          <Button className="!mt-8 py-3 w-full md:w-auto" {...link}></Button>
        </div>
      </div>
      <img
        // width={550}
        // height={442}
        {...image}
        className="object-cover rounded-xl max-h-screen basis-1/3 lg:h-[442px] md:shrink md:basis-1/2 lg:shrink-0"
      />
    </Container>
  </div>
)

export default ContentBlock
