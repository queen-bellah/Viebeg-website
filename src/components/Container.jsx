import clsx from "clsx"
import React from "react"

const Container = ({ children, className, ...otherProps }) => (
  <div className={clsx("max-w-6xl mx-auto px-4", className)} {...otherProps}>
    {children}
  </div>
)

export default Container
