import React from "react"
import Container from "./Container"

const BgImageTextBlock = ({ children, imageSrc }) => (
  <div className="relative flex justify-center flex-col h-screen">
    <Container>
      <div className="absolute inset-0">
        <img className="w-full h-full object-cover" src={imageSrc} alt="" />
        <div className="absolute inset-0 bg-midnight-blue-950/70" />
      </div>
      <div className="relative py-24">
        <p className="text-white max-w-3xl mx-auto font-medium text-xl md:text-2xl">
          {children}
        </p>
      </div>
    </Container>
  </div>
)

export default BgImageTextBlock
