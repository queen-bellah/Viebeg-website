import React from "react"
import clsx from "clsx"
import { Link } from "gatsby"

const Button = ({
  children,
  element = Link,
  theme = "primary",
  className,
  ...otherProps
}) => {
  const Element = element

  const THEMES = {
    primary: "bg-midnight-blue",
    secondary: "bg-dodger-blue",
  }
  return (
    <Element
      className={clsx(
        "cursor-pointer hover:opacity-80 py-2.5 px-6 me-2 gap-x-2 inline-flex items-center justify-center text-sm font-semibold text-white focus:outline-none rounded-full transition-all focus:z-10 focus:ring-4 focus:ring-gray-200",
        THEMES[theme],
        className,
      )}
      {...otherProps}
    >
      {children}
    </Element>
  )
}

export default Button
