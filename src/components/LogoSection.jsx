import React from "react"

import Slider from "react-slick"

const LogoSection = ({ title, images, slick }) => (
  <section className="space-y-12">
    <h2 className="text-black font-bold text-2xl tracking-tight text-center">
      {title}
    </h2>

    <div className="overflow-x-hidden">
      <Slider
        dots={false}
        infinite={true}
        autoplay={true}
        rows={1}
        autoplaySpeed={2000}
        speed={2000}
        cssEase="linear"
        slidesToShow={5}
        {...slick}
      >
        {images.map((image, index) => {
          const { relativePath } = image
          return (
            <img
              key={`logo-${index}`}
              height={45}
              className="px-1 h-12 my-auto object-contain"
              src={`/images/logos${relativePath}`}
              {...image}
            />
          )
        })}
      </Slider>
    </div>
  </section>
)

export default LogoSection
