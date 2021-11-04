/* This example requires Tailwind CSS v2.0+ */
import React, { Fragment } from 'react'
import { Popover, Transition } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/solid'
import {
  ChartBarIcon,
  CheckCircleIcon,
  XIcon,
  CursorClickIcon,
  MenuAlt2Icon,
  PhoneIcon,
  PlayIcon,
  ShieldCheckIcon,
  ViewGridIcon,
  MailIcon,
} from '@heroicons/react/outline'
import ReactPlayer from "react-player"

import homeVideo from "./../images/Heart.mp4"
import Testimonials from "../components/testimonials"
import Office from "./../images/jacques-dillies-jcav1COVvOc-unsplash.jpg"
import Combination from "./../images/marcel-scholte-LPurJnihmQI-unsplash.jpg"
import Count from "./../images/ibrahim-boran-ZOVj4QkmMBc-unsplash.jpg"
import Optimizing from "./../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"
import Logo from './../images/logo-white.png'
import bgImage from './../images/national-cancer-institute-L8tWZT4CcVQ-unsplash.jpg'
import computerImage from './../images/product3.png'

const statsBusinessModel = [
    { label: 'Health Care Providers', value: '+500' },
    { label: 'Countries', value: '3' },
    { label: 'Employees', value: '28' },
    { label: 'Suppliers', value: '+50' },
  ]

  const features = [
    {
      name: 'Autonomous supply',
      description: 'We collect data via our inventory management software and our online marketplace that are included in all our shipped products and through our automated solution, make sure that for each product, sufficient minimum quantities are always available at the hospital.',
    },
    {
      name: 'De-risking supply',
      description: 'Advanced pattern mining, pattern recognition and anomaly detection for early warning systems (outbreaks of disease, civil wars or climate events) and reasoning systems for adaptive autonomous real time decisions',
    },
    {
      name: 'Contingency plans',
      description: 'Our fully automated AI-powered procurement system adapts to highly contextual situations. This means that we use reasoning algorithms, not just pattern learning. AI that can reason about the unprecedented.',
    },
    
  ]
const stats = [
    { label: 'Countries of operation', value: '3' },
    { label: 'Products', value: '1000' },
    { label: 'Boxes Shipped Daily', value: '125' },
    { label: 'Supplier Partners', value: '49' },
    { label: 'Distribution Centers', value: '2'},
    { label: 'Order Fulfillment Rate', value: '100%'},
  ]
  
const solutions = [
  {
    name: 'Analytics',
    description: 'Get a better understanding of where your traffic is coming from.',
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Engagement',
    description: 'Speak directly to your customers in a more meaningful way.',
    href: '#',
    icon: CursorClickIcon,
  },
  { name: 'Security', description: "Your customers' data will be safe and secure.", href: '#', icon: ShieldCheckIcon },
  {
    name: 'Integrations',
    description: "Connect with third-party tools that you're already using.",
    href: '#',
    icon: ViewGridIcon,
  },
]
const callsToAction = [
  { name: 'Watch Demo', href: '#', icon: PlayIcon },
  { name: 'View All Products', href: '#', icon: CheckCircleIcon },
  { name: 'Contact Sales', href: '#', icon: PhoneIcon },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  return (
      <div>
          {/* Business Model */}
          <div className="relative py-16 overflow-hidden">
            <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full">
                <div className="relative h-full text-lg max-w-prose mx-auto" aria-hidden="true">
                <svg
                    className="absolute top-12 left-full transform translate-x-32"
                    width={404}
                    height={384}
                    fill="none"
                    viewBox="0 0 404 384"
                >
                    <defs>
                    <pattern
                        id="74b3fd99-0a6f-4271-bef2-e80eeafdf357"
                        x={0}
                        y={0}
                        width={20}
                        height={20}
                        patternUnits="userSpaceOnUse"
                    >
                        <rect x={0} y={0} width={4} height={4} className="text-blue-200" fill="currentColor" />
                    </pattern>
                    </defs>
                    <rect width={404} height={384} fill="url(#74b3fd99-0a6f-4271-bef2-e80eeafdf357)" />
                </svg>
                <svg
                    className="absolute top-1/2 right-full transform -translate-y-1/2 -translate-x-32"
                    width={404}
                    height={384}
                    fill="none"
                    viewBox="0 0 404 384"
                >
                    <defs>
                    <pattern
                        id="f210dbf6-a58d-4871-961e-36d5016a0f49"
                        x={0}
                        y={0}
                        width={20}
                        height={20}
                        patternUnits="userSpaceOnUse"
                    >
                        <rect x={0} y={0} width={4} height={4} className="text-indigo-200" fill="currentColor" />
                    </pattern>
                    </defs>
                    <rect width={404} height={384} fill="url(#f210dbf6-a58d-4871-961e-36d5016a0f49)" />
                </svg>
                <svg
                    className="absolute bottom-12 left-full transform translate-x-32"
                    width={404}
                    height={384}
                    fill="none"
                    viewBox="0 0 404 384"
                >
                    <defs>
                    <pattern
                        id="d3eb07ae-5182-43e6-857d-35c643af9034"
                        x={0}
                        y={0}
                        width={20}
                        height={20}
                        patternUnits="userSpaceOnUse"
                    >
                        <rect x={0} y={0} width={4} height={4} className="text-gray-200" fill="currentColor" />
                    </pattern>
                    </defs>
                    <rect width={404} height={384} fill="url(#d3eb07ae-5182-43e6-857d-35c643af9034)" />
                </svg>
                </div>
            </div>
            <div className="relative px-4 sm:px-6 lg:px-8">
                <div className="text-lg max-w-prose mx-auto">
                <h1>
                    <span className="mt-2 block text-2xl text-center leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">
                    The VieProcure Platform
                    </span>
                </h1>
                <p className="mt-8 text-lg text-center text-gray-500 leading-8">
                We are building modern tools for stakeholders in the medical supply chain to ensure that medical products are always available and accessible.
                </p>
                </div>
                
                <div className="lg:mt-12">
                    <div
                    className="laptop-container"
                    style={{background: "url(https://www.tempus.com/wp-content/themes/tempus-theme/dist/images/MacBook-Template-sm.png) 50% no-repeat"}}
                    >
                    <div class="screenshot center-screen visible-img">
                        <img src={computerImage} />
                    </div>
                    </div>
                </div>

                <div className="prose prose-indigo prose-lg text-gray-500 mx-auto lg:-mt-16">
                
                <ul>
                    <li>
                    <p>
                        Our data-driven logistics platform — encompassing shipping, warehousing, last-mile distribution, and inventory management — empowers healthcare facilities to better manage procurement, ensuring that they have the right type and quantities of medical supplies in stock to properly treat patients. 
                    </p>
                    </li>
                    <li>
                    <p>
                    By connecting healthcare providers directly with manufacturers — and thereby removing brokers and middlemen from the value chain — we can generate average cost savings of 40 percent for its customers. 
                    </p>
                    </li>
                </ul>
                </div>
            </div>
            </div>
            <div className="bg-indigo-500">
            <div className="relative">
                <div className="relative py-24 px-8 overflow-hidden lg:px-16">
                <div className="absolute inset-0 opacity-50 filter saturate-0 mix-blend-multiply">
                    <img
                    src={Office}
                    alt=""
                    className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative lg:col-span-1">
                    <dl className="my-5 text-center sm:max-w-7xl sm:mx-auto sm:grid sm:grid-cols-4 sm:gap-8">
                    {statsBusinessModel.map((stat) => (
                            <div key={stat.label} className="flex flex-col">
                            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-indigo-200">{stat.label}</dt>
                            <dd className="order-1 text-5xl font-extrabold text-white">{stat.value}</dd>
                            </div>
                    ))}
                    </dl>
                </div>
                </div>
            </div>
            </div>


            {/* AI */}
            <div className="relative py-16 bg-blue-50 text-center overflow-hidden">
      
                <div className="relative px-4 sm:px-6 lg:px-8">
                    
                    <div className="mt-6 prose prose-indigo prose-lg text-gray-500 mx-auto">
                    <p>
                    We build AI to anticipate shocks of all kinds, from supply shocks to climate events, to civil unrest, to ultimately deliver live-saving health products in challenging environments, just in time. 
                    </p>
                    <center>
                        <ReactPlayer
                        url="https://youtu.be/XPaxANkTMdE"
                        />
                        {/* <figcaption>Sagittis scelerisque nulla cursus in enim consectetur quam.</figcaption> */}
                    </center>
                    
                    </div>
                </div>
                </div>
                <div className="bg-white relative overflow-hidden">
                
                <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full">
                    <div className="relative h-full text-lg max-w-prose mx-auto" aria-hidden="true">
                    <svg
                        className="absolute top-12 left-full transform translate-x-32"
                        width={404}
                        height={384}
                        fill="none"
                        viewBox="0 0 404 384"
                    >
                    </svg>
                    <svg
                        className="absolute top-1/2 right-full transform -translate-y-1/2 -translate-x-32"
                        width={404}
                        height={384}
                        fill="none"
                        viewBox="0 0 404 384"
                    >
                        <defs>
                        <pattern
                            id="f210dbf6-a58d-4871-961e-36d5016a0f49"
                            x={0}
                            y={0}
                            width={20}
                            height={20}
                            patternUnits="userSpaceOnUse"
                        >
                            <rect x={0} y={0} width={4} height={4} className="text-indigo-200" fill="currentColor" />
                        </pattern>
                        </defs>
                        <rect width={404} height={384} fill="url(#f210dbf6-a58d-4871-961e-36d5016a0f49)" />
                    </svg>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-16 lg:px-8">
                    {features.map((feature) => (
                        <div key={feature.name} className="lg:grid lg:grid-cols-5 lg:gap-x-8 py-8"> 
                            <div className="text-right mr-4 lg:col-span-2">
                            <p className="text-lg uppercase font-medium text-primary after:bg-gray-900 ">{feature.name}</p>
                            <hr className="inline-block bg-primary border-0 h-1 w-24 md:w-24" />
                            </div>
                            <div className="lg:mt-0 lg:col-span-3">
                            <p className="text-lg text-gray-500">
                                {feature.description}
                            </p>
                            </div>
                        </div>
                        ))}
                    
                </div>
                </div>


                    {/* Establish clinics */}
                    
                    <div className="bg-gray-400">
                        <div className="relative">
                            <div className="relative py-24 px-8 overflow-hidden lg:px-16">
                            <div className="absolute inset-0 opacity-50 filter saturate-0 mix-blend-multiply">
                                <img
                                src={Count}
                                alt=""
                                className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="relative lg:col-span-1">
                                <dl className="my-5 text-center sm:max-w-8xl sm:mx-auto sm:grid sm:grid-cols-6 sm:gap-8">
                                {stats.map((stat) => (
                                        <div key={stat.label} className="flex flex-col">
                                        <dt className="order-2 mt-2 text-lg leading-2 font-medium text-gray-200">{stat.label}</dt>
                                        <dd className="order-1 text-5xl font-extrabold text-white">{stat.value}</dd>
                                        </div>
                                ))}
                                </dl>
                            </div>
                            </div>
                        </div>
                    </div>
                {/* Purpose */}
                <div className="relative py-16 bg-white overflow-hidden">
                    <div className="relative px-4 sm:px-6 lg:px-8">
                        <div className="mt-6 prose prose-indigo prose-lg text-gray-500 mx-auto">
                        <p className="text-2xl">
                        Accessibility and affordability are still the biggest challenge to healthcare delivery in Africa, given broken supply chain, the financial constrains and <span className="text-primary font-bold">poor stock management by private and public health care providers</span>.
                        </p>
                        <p>
                        Even though only 17 % of the world’s population live in Africa, Africa shares 30% of the world’s disease burden. 67% of disease-related deaths can be attributed to preventable causes and the broken supply chain of medical supply in Africa.           </p>
                        <p>
                        More than 50% of Africans don‘t have access to decent medical supply in part because they live in places that are hard to serve with traditional methods. 
                        </p>
                        </div>
                    </div>
                    </div>

                    <div className="relative bg-indigo-800 flex justify-center flex-col h-screen">
                    <div className="absolute inset-0">
                        <img
                        className="w-full h-full object-cover"
                        src={Optimizing}
                        alt=""
                        />
                        <div className="absolute inset-0 bg-gray-400 mix-blend-multiply" aria-hidden="true" />
                    </div>
                    <div className="relative mx-12 py-24">
                        <p className="text-white max-w-5xl font-medium text-2xl">
                        By optimizing medical supply through our AI-powered Inventory Management and Procurement System for hospitals, VIEBEG will make healthcare affordable and accessible all over Africa and save millions of lives. We’re building a massive distribution system for medical products and equipment and we believe we will also do a lot of good.
                        </p>
                    </div>
                    </div>

                    <Testimonials />

                    {/* Contact */}
                    <div className="bg-gray-100">
      <div className="relative py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 filter saturate-0 mix-blend-multiply">
            <img
              src={bgImage}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        <div className="relative max-w-5xl mx-auto bg-white shadow-xl lg:rounded-xl">
          <h2 className="sr-only">Contact us</h2>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Contact information */}
            <div className="relative overflow-hidden py-10 px-6 col-span-2 bg-indigo-700 lg:rounded-l-xl sm:px-10 xl:p-12">
              <div className="absolute inset-0 pointer-events-none sm:hidden" aria-hidden="true">
                <svg
                  className="absolute inset-0 w-full h-full"
                  width={343}
                  height={388}
                  viewBox="0 0 343 388"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M-99 461.107L608.107-246l707.103 707.107-707.103 707.103L-99 461.107z"
                    fill="url(#linear1)"
                    fillOpacity=".1"
                  />
                  <defs>
                    <linearGradient
                      id="linear1"
                      x1="254.553"
                      y1="107.554"
                      x2="961.66"
                      y2="814.66"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#fff" />
                      <stop offset={1} stopColor="#fff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div
                className="hidden absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none sm:block lg:hidden"
                aria-hidden="true"
              >
                <svg
                  className="absolute inset-0 w-full h-full"
                  width={359}
                  height={339}
                  viewBox="0 0 359 339"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M-161 382.107L546.107-325l707.103 707.107-707.103 707.103L-161 382.107z"
                    fill="url(#linear2)"
                    fillOpacity=".1"
                  />
                  <defs>
                    <linearGradient
                      id="linear2"
                      x1="192.553"
                      y1="28.553"
                      x2="899.66"
                      y2="735.66"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#fff" />
                      <stop offset={1} stopColor="#fff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div
                className="hidden absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none lg:block"
                aria-hidden="true"
              >
                <svg
                  className="absolute inset-0 w-full h-full"
                  width={160}
                  height={678}
                  viewBox="0 0 160 678"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M-161 679.107L546.107-28l707.103 707.107-707.103 707.103L-161 679.107z"
                    fill="url(#linear3)"
                    fillOpacity=".1"
                  />
                  <defs>
                    <linearGradient
                      id="linear3"
                      x1="192.553"
                      y1="325.553"
                      x2="899.66"
                      y2="1032.66"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#fff" />
                      <stop offset={1} stopColor="#fff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <img src={Logo} className="h-8 w-auto sm:h-10 " />
              <h3 className="text-lg pt-4 font-medium text-white">Talk to an expert</h3>
              <p className="mt-6 text-base text-indigo-50 max-w-3xl">
                Contact us to learn more about how we make medical supplies affordable and accessible.
              </p>
              <dl className="mt-8 space-y-6">
                <dt>
                  <span className="sr-only">Phone number</span>
                </dt>
                <dd className="flex text-base text-indigo-50">
                  <PhoneIcon className="flex-shrink-0 w-6 h-6 text-indigo-200" aria-hidden="true" />
                  <span className="ml-3">+250 782 205 366</span>
                </dd>
                <dt>
                  <span className="sr-only">Email</span>
                </dt>
                <dd className="flex text-base text-indigo-50">
                  <MailIcon className="flex-shrink-0 w-6 h-6 text-indigo-200" aria-hidden="true" />
                  <span className="ml-3">office@viebeg.com</span>
                </dd>
              </dl>
              <ul className="mt-8 flex space-x-12" role="list">
                <li>
                  <a className="text-indigo-200 hover:text-indigo-100" href="#">
                    <span className="sr-only">Facebook</span>
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      aria-hidden="true"
                    >
                      <path
                        d="M22.258 1H2.242C1.556 1 1 1.556 1 2.242v20.016c0 .686.556 1.242 1.242 1.242h10.776v-8.713h-2.932V11.39h2.932V8.887c0-2.906 1.775-4.489 4.367-4.489 1.242 0 2.31.093 2.62.134v3.037l-1.797.001c-1.41 0-1.683.67-1.683 1.653v2.168h3.362l-.438 3.396h-2.924V23.5h5.733c.686 0 1.242-.556 1.242-1.242V2.242C23.5 1.556 22.944 1 22.258 1"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a className="text-indigo-200 hover:text-indigo-100" href="#">
                    <span className="sr-only">GitHub</span>
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      aria-hidden="true"
                    >
                      <path
                        d="M11.999 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.386.6.11.819-.26.819-.578 0-.284-.01-1.04-.017-2.04-3.337.724-4.042-1.61-4.042-1.61-.545-1.386-1.332-1.755-1.332-1.755-1.09-.744.082-.73.082-.73 1.205.086 1.838 1.238 1.838 1.238 1.07 1.833 2.81 1.304 3.493.996.109-.775.419-1.303.762-1.603C7.145 17 4.343 15.97 4.343 11.373c0-1.31.468-2.382 1.236-3.22-.124-.304-.536-1.524.118-3.176 0 0 1.007-.323 3.3 1.23.956-.266 1.983-.4 3.003-.404 1.02.005 2.046.138 3.005.404 2.29-1.553 3.296-1.23 3.296-1.23.655 1.652.243 2.872.12 3.176.77.838 1.233 1.91 1.233 3.22 0 4.61-2.806 5.624-5.478 5.921.43.37.814 1.103.814 2.223 0 1.603-.015 2.898-.015 3.291 0 .321.217.695.825.578C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12.001-12"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a className="text-indigo-200 hover:text-indigo-100" href="#">
                    <span className="sr-only">Twitter</span>
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      aria-hidden="true"
                    >
                      <path
                        d="M7.548 22.501c9.056 0 14.01-7.503 14.01-14.01 0-.213 0-.425-.015-.636A10.02 10.02 0 0024 5.305a9.828 9.828 0 01-2.828.776 4.94 4.94 0 002.165-2.724 9.867 9.867 0 01-3.127 1.195 4.929 4.929 0 00-8.391 4.491A13.98 13.98 0 011.67 3.9a4.928 4.928 0 001.525 6.573A4.887 4.887 0 01.96 9.855v.063a4.926 4.926 0 003.95 4.827 4.917 4.917 0 01-2.223.084 4.93 4.93 0 004.6 3.42A9.88 9.88 0 010 20.289a13.941 13.941 0 007.548 2.209"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact form */}
            <div className="py-10 px-6 sm:px-10 lg:col-span-3 xl:p-12">
              <h3 className="text-xl font-medium text-gray-900">Learn more about our work</h3>
              <form action="#" method="POST" className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
                
                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-900">
                    Email address
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-900">
                    Subject
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <div className="flex justify-between">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-900">
                      Message
                    </label>
                    <span id="message-max" className="text-sm text-gray-500">
                      Max. 500 characters
                    </span>
                  </div>
                  <div className="mt-1">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 border border-gray-300 rounded-md"
                      aria-describedby="message-max"
                      defaultValue={''}
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 sm:flex sm:justify-end">
                  <button
                    type="submit"
                    className="mt-2 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-auto"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

      </div>
  )
}
