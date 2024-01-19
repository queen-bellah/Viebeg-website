/* This example requires Tailwind CSS v2.0+ */
import React from "react"
import Slider from "react-slick"

import KFH from "./../images/testimonies/king.png"
import Legacy from "./../images/testimonies/download.png"
import Jubilee from "./../images/testimonies/dental.png"

import Container from "./Container"

const TESTIMONIES = [
  {
    logo: KFH,
    location: "King Faisal Hospital, Rwanda",
    description:
      "Viebeg has an outstanding customer service and a wide range of products that are delivered almost instantly at very attractive prices.",
  },
  {
    logo: Legacy,
    location: "Legacy Clinics, Rwanda",
    description:
      "We have been working with Viebeg for long time and are amazed by its efficient operations and the flexibility of its team.",
  },
  {
    logo: Jubilee,
    location: "Jubilee Dental Clinic, Rwanda",
    description:
      "Viebeg’s online store enables us to order new products whenever we want, from any place at any time and thus enables us to focus more on our customers.",
  },
]

const TestimonialsSection = () => {
  {
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
    }
    return (
      <section>
        <Container>
          <h2 className="text-black font-bold text-3xl tracking-tight text-center mb-12">
            Testimonials
          </h2>
          <Slider {...settings} className="text-center">
            {TESTIMONIES.map(({ description, location, logo }) => (
              <div className="max-w-4xl py-12 px-16 border border-gray-200 rounded-xl">
                <img className="h-12 w-auto mx-auto" src={logo} alt="" />
                <blockquote className="mt-6">
                  <p className="text-xl font-medium leading-tight max-w-2xl mx-auto">
                    {description}
                  </p>
                  <footer className="my-6">
                    <p className="font-medium text-gray-500">{location}</p>
                  </footer>
                </blockquote>
              </div>
            ))}
          </Slider>
        </Container>
      </section>
    )
  }
}

export default TestimonialsSection
