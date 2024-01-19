import React from "react"
import clsx from "clsx"

import Container from "./Container"
import Button from "./Button"

const ContentBlock = ({ title, children, image, link, reverse }) => (
  <div className={clsx(reverse && "bg-light-blue", "py-16")}>
    <Container
      className={clsx(
        "flex items-center space-y-4 justify-between gap-8 md:gap-x-20",
        reverse && "flex-row-reverse"
      )}
    >
      <div className="basis-1/2 shrink-0">
        <div className="space-y-4 text-gray-600 md:text-lg">
          <h2 className="text-black font-bold text-3xl tracking-tight">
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
        className="object-cover rounded-xl h-[442px]"
      />
    </Container>
  </div>
)

export default ContentBlock
