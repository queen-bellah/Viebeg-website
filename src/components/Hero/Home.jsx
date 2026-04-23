import React from "react"
import { Link } from "gatsby"
import { withPrefix } from "gatsby"

import Container from "../Container"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-fade"

import { TypeAnimation } from "react-type-animation"

import assetLifecycleManagementImage from "./../../images/asset_lifecycle_management.png"
import consumablesImage from "./../../images/consumables.jpg"
import bg from "./../../images/bigbg.png"
import procurementImage from "./../../images/joshua-mayo-MCIm2A6hLXs-unsplash.jpg"
import financeImage from "./../../images/sol.png"

const SWIPER_DATA = [
  {
    image: consumablesImage,
    description: "Our Consumables",
    href: "https://client.vieprocure.com/main/catalog",
  },
  {
    image: procurementImage,
    description: "Our Procurement Optimization",
    href: "/solutions/procurement-optimization",
  },
  {
    image: assetLifecycleManagementImage,
    description: "Our Asset Lifecycle Management",
    href: "solutions/asset-lifecycle-management",
  },
  {
    image: bg,
    description: "Our Equipment",
    href: "https://client.vieprocure.com/main/catalog",
  },
  {
    image: financeImage,
    description: "Our Financing Solutions",
    href: "/solutions/financing-solutions",
  },
]

const Home = () => {
  return (
    <section
      style={{
        background: `url(${withPrefix("/images/endless-constellation.svg")})`,
      }}
      className="relative pt-40 pb-12 lg:pb-20 after:absolute after:top-0 after:left-0 after:h-full after:w-full after:bg-[linear-gradient(106deg,_#FFF_15.47%,_rgba(235,_244,_255,_0.75)_85.11%)]"
    >
      <Container>
        <div className="md:justify-between md:gap-8 md:items-center md:flex  md:flex-row">
          <div className="space-y-8 flex-shrink-0 relative z-10 basis-1/2 lg:basis-1/2">
            <div className="text-center max-w-lg mx-auto md:max-w-lg md:text-left md:mx-0">
              <h1 className="font-bold mb-2 text-midnight-blue text-4xl leading-none tracking-tight md:max-w-md md:text-5xl lg:text-6xl">
                Transforming the future
              </h1>
              <div className="text-red-800 text-lg md:text-xl">
                <TypeAnimation
                  sequence={[
                    "of Healthcare in Africa",
                    1000,
                    "with AI Analytics",
                    1000,
                    "with Data-Driven Solutions",
                    1000,
                    "with Health Equity",
                    1000,
                    "with Cutting-Edge Technologies",
                    1000,
                  ]}
                  style={{
                    fontSize: "1.5em",
                    "@media (max-width: 770px)": {
                      fontSize: "1em",
                    },
                  }}
                  repeat={Infinity}
                />
              </div>
            </div>
            <div className="text-center md:text-left">
              {/* <Button>
                View demo <PlayIcon height={20} className="opacity-80" />
              </Button> */}
              <p className="text-lg text-center md:text-left max-w-md text-gray-600 font-medium">
                An integrated health intelligence platform combining AI-powered diagnostics,
                disease burden forecasting, Smart Clinic deployment and predictive maintenance,
                making healthcare more accessible, affordable and measurable across Sub-Saharan Africa.
              </p>
            </div>
          </div>

          <Swiper
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            speed={2000}
            loop={true}
            spaceBetween={50}
            slidesPerView={1}
            effect="fade"
            className="h-[300px] mt-16 mx-auto max-w-md md:h-[450px] md:max-w-none md:mx-0 md:mt-0 md:basis-1/2"
            modules={[Autoplay, EffectFade]}
          >
            {SWIPER_DATA.map(({ image, description, href }) => {
              const isExternal = href.includes("http")
              const Component = isExternal ? "a" : Link

              return (
                <SwiperSlide
                  key={description}
                  className="relative p-8 rounded-3xl !flex items-end overflow-hidden after:-z-10 after:absolute after:top-0 after:left-0 after:w-full after:h-full after:bg-[linear-gradient(180deg,_rgba(0,_0,_0,_0.20)_47.17%,_#1F1F1F_91.17%)]"
                >
                  <img
                    src={image}
                    width={588}
                    height={530}
                    className="absolute left-0 top-0 w-full h-full -z-10 bg-white"
                  />

                  <Component
                    {...(isExternal ? { href: href } : { to: href })}
                    className="text-xl text-white font-bold z-10 md:text-2xl after:z-10 after:absolute after:left-0 after:top-0 after:w-full after:h-full"
                  >
                    {description}
                  </Component>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </Container>
    </section>
  )
}
export default Home
