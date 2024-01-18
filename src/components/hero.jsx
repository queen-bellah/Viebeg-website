/* This example requires Tailwind CSS v2.0+ */
import React, {Fragment, useState, useEffect} from "react"
import {Link} from "gatsby"
import {Popover, Transition} from "@headlessui/react"
import {ChevronDownIcon} from "@heroicons/react/solid"
import {PrimeReactProvider} from "primereact/api"
import ScrollToTop from "react-scroll-to-top";
import "./header.css"
// Import Swiper React components
import {Swiper, SwiperSlide} from "swiper/react"
import VisibilitySensor from "react-visibility-sensor"
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {A11y, FreeMode, Navigation, Pagination, Scrollbar} from 'swiper/modules';
import "swiper/css"

import headerImageServices from "./../images/arseny-togulev-DE6rYp1nAho-unsplash.jpg"
import teamImage from "./../images/TEAM5.jpeg"
import imageHeaderStory from "./../images/OFFICE.jpeg"
import imgeHeaderCsr from "./../images/CSR2.jpeg"
import journey from "./../images/journey.png"
import market from "./../images/market.png"
// import market1 from "./../images/market1.png"
import market1 from "./../images/markerplace.png"
import market2 from "./../images/market1.png"
import sol from "./../images/sol.png"
import new1 from "./../images/new.png"
import Slider from "react-slick"
import {BsGlobeEuropeAfrica} from "react-icons/bs"
import {BsBoxSeamFill} from "react-icons/bs"
import {FaBoxes} from "react-icons/fa"
import {FaHospital} from "react-icons/fa"
import {PiWarehouseFill} from "react-icons/pi"
import {FaClinicMedical} from "react-icons/fa"
import {LiaCoinsSolid} from "react-icons/lia"
import {FiCheckSquare} from "react-icons/fi"

import KFH from "./../images/testimonies/king.png"
import Legacy from "./../images/testimonies/download.png"
import Jubilee from "./../images/testimonies/dental.png"
import Solution from "./solution"
import Feature from "./features"
import Section1 from "./Section1"
import getIconComponent from "./getIconComponent"
import logos from "../images/logos"

import logo1 from "./../images/logos/BEST CARE SPECIALISTS HOSPITAL LTD.jpg"
import CountUp from "react-countup"
import Ticker from "./Tickers"

const customerLogos = [
    logos.logo1,
    logos.logo2,
    logos.logo3,
    logos.logo4,
    logos.logo5,
    logos.logo6,
    logos.logo7,
    logos.logo8,
    logos.logo9,
    logos.logo10,
]
const collections = [
    {
        name: "Our Story",
        href: "/about/story",
        imageSrc: imageHeaderStory,
        imageAlt: "Woman wearing a comfortable cotton t-shirt.",
    },
    {
        name: "Our Solution",
        href: "/services",
        imageSrc: headerImageServices,
        imageAlt: "Man wearing a comfortable and casual cotton t-shirt.",
    },
    {
        name: "CSR",
        href: "/philosophy/socially-responsible-company",
        imageSrc: imgeHeaderCsr,
        imageAlt:
            "Person sitting at a wooden desk with paper note organizer, pencil and tablet.",
    },
    {
        name: "Team",
        href: "/about/team",
        imageSrc: teamImage,
        imageAlt:
            "Person sitting at a wooden desk with paper note organizer, pencil and tablet.",
    },
]

const value = {
    cssTransition: false,
}

const solutionData = {
    order: 0,
    hasTitle: true,
    title: "MARKETPLACE",
    img: market1,
    description1: `Market access: Our manufacturers and suppliers
              can directly sell to our huge network of hospitals,
              clinics, pharmacies, doctors and healthcare providers
              in Kenya, Rwanda, Burundi and DRC.`,

    description2: `Time-saving: One-stop-shop for medical supplies
              (no need to procure from many different suppliers
              anymore)`,
    cta: "Explore our solutions",
    href: "https://client.vieprocure.com/",

}

const solutionData1 = {
    order: 1,
    img: market2,
    hasTitle: false,
    title: "Procurement Optimization",
    description1: `Procurement optimization: The right medical
        products and equipment are always available at
        the health facility based on our data-driven
        procurement platform`,

    description2: `Product optimization: We Increase quality and
        affordability of medical products (we aggregate
        the demand for our clinics)`,
    cta: "Learn more",
}

const solutionData2 = {
    order: 0,
    hasTitle: false,
    img: new1,
    title: "Asset Lifecycle Management",
    description1: `Oversees the complete healthcare asset
      management lifecycle using an advanced automated
      system. Ensure smooth, cost-effective, and efficient
      operations by monitoring, measuring, and managing
      all capital assets within your facility.
      `,
    description2: `Encompassing ad-hoc maintenance, breakdown
      maintenance, preventive maintenance, installation,
      calibration, and operational training.`,
    cta: "Read more",
}

const solutionData3 = {
    order: 1,
    hasTitle: false,
    img: sol,
    title: "Financing Solutions",
    description1: `By forecasting the health demand in each region and
      comparing it to the current availability of health services,
      VIEBEG is providing health care facilities with a valuable tool
      that identifies the optimal investments in their healthcare
      infrastructure.
      `,

    description2: `Hospitals and clinics have access to best prices thanks to
      the aggregation of demand from our 850+ healthcare
      providers and to innovative financing options (equipment
      financing and BNPL) from VIEBEG Finance and from our
      financing partners (banks, debt investors, fintechs) through
      our credit scoring algorithm.
      `,
    cta: "Read more",
}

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

const statistics = [
    {
        title: "Countries",
        icon: "BsGlobeEuropeAfrica",
        metrics: 3,
        postfix: "",
    },
    {
        title: "Products",
        icon: "BsBoxSeamFill",
        metrics: 3500,
        postfix: "+",
    },
    {
        title: "Products Sold",
        icon: "FaBoxes",
        metrics: 400,
        postfix: "K+",
    },
    {
        title: "Healthcare Providers",
        icon: "PiWarehouseFill",
        metrics: 950,
        postfix: "+",
    },
    {
        title: "Suppliers",
        icon: "FaClinicMedical",
        metrics: 60,
        postfix: "+",
    },
    {
        title: "Pacient served",
        icon: "LiaCoinsSolid",
        metrics: 1.1,
        postfix: "M+",
    },
    {
        title: "Avelage cost saved",
        icon: "LiaCoinsSolid",
        metrics: 42,
        postfix: "%",
    },
    {
        title: "Order fullfilment rate",
        icon: "FiCheckSquare",
        metrics: 100,
        postfix: "%",
    },
]

function classNames(...classes) {
    return classes.filter(Boolean).join(" ")
}

export default function Hero() {

    return (
        <div><Section1/>
            <div className="relative">
                <header>
                </header>
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:pt-8 md:pt-16 sm:pl-2 sm:pr-2 md:pl-10 md:pr-10">
                    <div className="test_side flex flex-col justify-center">
                        <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Our journey is people
                        </h2>
                        <div className="mt-8 text-lg text-gray-500 leading-8">
                            <p>
                                In developing countries, every minute five people die because of
                                limited capacity of medical care. Medical supply and equipment
                                shortage due to weak infrastructure and poor procurement processes
                                are the main cause
                            </p>
                            <button
                                type="button"
                                class="text-white bg-primary hover:bg-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-5"
                            >
                                Read more
                            </button>
                        </div>
                    </div>
                    <div className="image_side p-16">
                        <img
                            src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?q=80&w=1476&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            className="max-w-3/5"
                            alt="doc"
                        />
                    </div>
                </section>

                <section className="flex  flex-col items-center">
                    <h2 className="mt-10 mb-8 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Testimonials
                    </h2>

                    <div className="w-full max-w-xl mx-auto">
                        <Slider
                            dots={true}
                            infinite={true}
                            autoplay={true}
                            autoplaySpeed={2500}
                            speed={500}
                            centerPadding={"60px"}
                            slidesToShow={1}
                            slidesToScroll={1}
                        >
                            {buildTestimonialCards()}
                        </Slider>
                    </div>

                    {/* <div className="testimonials pr-16 pl-16">
          {testimonies.map(item => {
            return (
              <div
                key={item.location}
                className="bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 testimonials_item"
              >
                <a href="#" className="pb-4">
                  <img
                    className="rounded-t-lg p-4"
                    src={item.logo}
                    alt="item.logo"
                  />
                </a>
                <div className="p-5 pt-8">
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div> */}
                </section>

                <section className="flex  flex-col items-center">
                    <h2 className="mt-24 mb-8 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Join our 600+ customers
                    </h2>

                    {/*<div className="w-full max-w-3xl mx-auto">*/}
                    {/*    <Swiper*/}
                    {/*        modules={[FreeMode, Pagination, Navigation, Scrollbar, A11y]}*/}
                    {/*        slidesPerView={1}*/}
                    {/*        pagination={{clickable: true, enabled: true}}*/}
                    {/*        autoplay={{delay: 1000, disableOnInteraction: false}}*/}
                    {/*    >*/}
                    {/*        {customerLogos.map(item => (*/}
                    {/*            <SwiperSlide>*/}
                    {/*                <img src={item} alt="" className="px-1 h-12 my-auto object-contain"/>*/}
                    {/*            </SwiperSlide>*/}
                    {/*        ))}*/}
                    {/*    </Swiper>*/}
                    {/*</div>*/}

                    <div className="w-full max-w-3xl mx-auto">
                        <Slider
                            dots={false}
                            infinite={true}
                            autoplay={true}
                            rows={1}
                            autoplaySpeed={600}
                            speed={600}
                            cssEase="linear"
                            slidesToShow={7}
                            slidesToScroll={1}
                            centerPadding="60px"
                        >
                            {customerLogos.map(item => (
                                <img src={item} alt="" className="px-1 h-12 my-auto object-contain"/>
                            ))}
                        </Slider>
                    </div>
                </section>

                <section className="flex  flex-col items-center">
                    <h2 className="mt-16 mb-8 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Our Statistics
                    </h2>

                    <div
                        className="statistics grid md:grid-cols-3 lg:grid-cols-4 lg:gap-4 md:gap-3 sm:grid-cols-2 sm:gap-2 w-full">
                        {statistics.map(item => {
                            return (
                                <div className="statistics_item mt-8">
                                    <div className="statistics_icon flex items-center justify-center">
                                        {getIconComponent(item.icon)}
                                    </div>

                                    <div className="statistics_text text-gray-200">
                                        <Ticker
                                            className="count"
                                            start={1}
                                            end={item.metrics}
                                            suffix={item.postfix}
                                        />
                                        {/* <h2>{item.metrics}</h2> */}
                                        <p>{item.title}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <Solution solutionData={solutionData}/>
                <Solution solutionData={solutionData1}/>
                <Solution solutionData={solutionData2}/>
                <Solution solutionData={solutionData3}/>
                <Feature/>
                <ScrollToTop width={'24px'} height={'24px'}
                             style={{display: "flex", justifyContent: "center", alignItems: "center"}} smooth/>
            </div>
        </div>
    )
}

function buildTestimonialCards() {
    return testimonies.map(item => {
        return (
            <div className={'px-2'}>
                <div
                    className="mx-2 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                    <div key={item.location} className="">
                        <a href="#" className="pb-4">
                            <img className="rounded-t-lg h-20 object-contain" src={item.logo} alt="item.logo"/>
                        </a>
                        <div className="p-5 pt-8">
                            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                                {item.description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        )
    })
}
