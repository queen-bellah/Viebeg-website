/* This example requires Tailwind CSS v2.0+ */
import React from "react"

import { Pagination, Scrollbar, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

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
    return (
      <section>
        <Container>
          <h2 className="text-black font-bold text-3xl tracking-tight text-center mb-12">
            Testimonials
          </h2>

          <Swiper
            modules={[Pagination, Scrollbar, A11y]}
            spaceBetween={50}
            slidesPerView={1}
            autoHeight={true}
            pagination={{
              clickable: true,
              enabled: true,
              el: ".testimonials-pagination",
            }}
            className="max-w-4xl mx-auto text-center border border-gray-200 rounded-xl shadow"
          >
            {TESTIMONIES.map(({ description, location, logo }) => (
              <SwiperSlide
                className="py-12 px-16 space-y-6"
                style={{ lineHeight: 0 }}
                key={
                  <i className="fa fa-location-arrow" aria-hidden="true"></i>
                }
              >
                <img className="h-12 w-auto mx-auto" src={logo} alt="" />
                <div className="space-y-6">
                  <p className="text-md md:text-lg lg:text-xl font-medium leading-tight mx-auto">
                    {description}
                  </p>
                  <p className="text-sm md:text-base font-medium text-gray-500 leading-normal">
                    {location}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="mt-4 testimonials-pagination text-center" />
        </Container>
      </section>
    )
  }
}

export default TestimonialsSection
