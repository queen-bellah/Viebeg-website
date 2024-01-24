import React from "react"
import clsx from "clsx"

import Container from "./Container"
import Button from "./Button"

const ContentBlock = ({ title, children, image, link, reverse }) => (
  <div className={clsx(reverse && "bg-midnight-blue-50/50", "py-16 relative")}>
    <Container
      className={clsx(
        "flex flex-col items-center justify-between gap-8 md:max-w-5xl md:gap-x-20 md:flex-row",
        reverse && "md:flex-row-reverse",
      )}
    >
      <div className="basis-1/2 shrink-0">
        <div className="text-center max-w-md mx-auto space-y-6 text-gray-600 md:text-left md:max-w-none md:mx-0 md:text-lg">
          <h2 className="text-black font-bold text-2xl tracking-tight leading-tight md:text-3xl">
            {title}
          </h2>
          <div className="space-y-4 text-left">{children}</div>
          <Button className="!mt-8 py-3" {...link}></Button>
        </div>
      </div>
      <div className="w-80 h-80 lg:basis-1/2 lg:h-[400px]">
        <img
          // width={550}
          // height={442}
          {...image}
          className="h-full w-full object-cover rounded-xl"
        />
      </div>
    </Container>
  </div>
)

export default ContentBlock
