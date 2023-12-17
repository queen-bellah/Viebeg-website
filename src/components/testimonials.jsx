/* This example requires Tailwind CSS v2.0+ */
import React, { Component } from "react"
import Slider from "react-slick"

import KFH from "./../images/testimonies/king.png"
import Legacy from "./../images/testimonies/download.png"
import Jubilee from "./../images/testimonies/dental.png"
import logos from "../images/logos"


const testimonies = [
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

export default class Example extends Component {
  render() {
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
    }
    return (
      <div className="bg-white py-16 lg:py-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <h2 className="text-center text-primary font-bold text-3xl">
              Our clients love our products
            </h2>
          </div>
          <div className="relative py-16 px-8  overflow-hidden lg:px-16 text-center">
            {/* <div className="absolute inset-0 opacity-50 filter saturate-0 mix-blend-multiply">
            <img
              src="https://images.unsplash.com/photo-1601381718415-a05fb0a261f3?ixid=MXwxMjA3fDB8MHxwcm9maWxlLXBhZ2V8ODl8fHxlbnwwfHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1216&q=80"
              alt=""
              className="w-full h-full object-cover"
            />
          </div> */}
            <Slider {...settings}>
              {testimonies.map(item => (
                <div className="max-w-3xl text-center mx-auto">
                  <img className="h-12 w-auto mx-auto" src={item.logo} alt="" />
                  <blockquote className="mt-6">
                    <p className="text-xl sm:text-xl text-gray-900">
                      {item.description}
                    </p>
                    <footer className="my-6">
                      <p className="flex flex-col font-medium text-gray-700">
                        <span>{item.location}</span>
                      </p>
                    </footer>
                  </blockquote>
                </div>
              ))}
              {/* <div className="grid space-y-8">
                {testimonies.map(item => (
                  <div className="max-w-3xl text-center mx-auto">
                    <img
                      className="h-12 w-auto mx-auto"
                      src={item.logo}
                      alt=""
                    />
                    <blockquote className="mt-6">
                      <p className="text-xl sm:text-xl text-gray-900">
                        {item.description}
                      </p>
                      <footer className="my-6">
                        <p className="flex flex-col font-medium text-gray-700">
                          <span>{item.location}</span>
                        </p>
                      </footer>
                    </blockquote>
                  </div>
                ))}
              </div> */}
            </Slider>
          </div>
        </div>
      </div>
    )
  }
}
