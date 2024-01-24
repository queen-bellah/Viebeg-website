import React from "react"

import { BsGlobeEuropeAfrica, BsBoxSeamFill } from "react-icons/bs"
import { FaBoxes, FaClinicMedical } from "react-icons/fa"
import { PiWarehouseFill } from "react-icons/pi"
import { LiaCoinsSolid } from "react-icons/lia"
import { FiCheckSquare } from "react-icons/fi"

import Container from "./Container"
import Ticker from "./Tickers"

const STATS = [
  {
    title: "Countries",
    icon: <BsGlobeEuropeAfrica className="h-8 w-8" />,
    metrics: 3,
    postfix: "",
  },
  {
    title: "Products",
    icon: <BsBoxSeamFill className="h-8 w-8" />,
    metrics: 3500,
    postfix: "+",
  },
  {
    title: "Products Sold",
    icon: <FaBoxes className="h-8 w-8" />,
    metrics: 400,
    postfix: "K+",
  },
  {
    title: "Healthcare Providers",
    icon: <PiWarehouseFill className="h-8 w-8" />,
    metrics: 950,
    postfix: "+",
  },
  {
    title: "Suppliers",
    icon: <FaClinicMedical className="h-8 w-8" />,
    metrics: 60,
    postfix: "+",
  },
  {
    title: "Patients served",
    icon: <LiaCoinsSolid className="h-8 w-8" />,
    metrics: 1.1,
    postfix: "M+",
  },
  {
    title: "Average cost saved",
    icon: <LiaCoinsSolid className="h-8 w-8" />,
    metrics: 42,
    postfix: "%",
  },
  {
    title: "Order fullfilment rate",
    icon: <FiCheckSquare className="h-8 w-8" />,
    metrics: 100,
    postfix: "%",
  },
]

const StatisticsSection = () => (
  <section className=" bg-midnight-blue text-white py-16 lg:py-24">
    <Container>
      <h2 className="text-white font-bold text-2xl tracking-tight text-center mb-16 md:text-3xl">
        Our Statistics
      </h2>
      <div className="grid gap-x-14 gap-y-12 justify-center sm:max-w-lg sm:mx-auto sm:grid-cols-2 md:max-w-none md:grid-cols-3 lg:grid-cols-4">
        {STATS.map(({ icon, metrics, postfix, title }) => {
          return (
            <div className="flex gap-4 items-center" key={title}>
              <div className="flex items-center shrink-0 justify-center rounded-full w-16 h-16 bg-gray-900 text-gray-300">
                {icon}
              </div>

              <div>
                <Ticker
                  className="font-bold text-3xl leading-none sm:text-4xl"
                  start={1}
                  end={metrics}
                  suffix={postfix}
                />
                <p className="font-medium text-white/70 mt-1 text-sm">
                  {title}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </Container>
  </section>
)

export default StatisticsSection
