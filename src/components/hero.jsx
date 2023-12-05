/* This example requires Tailwind CSS v2.0+ */
import React, { Fragment } from 'react'
import { Link } from 'gatsby'
import { Popover, Transition } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/solid'
import { PrimeReactProvider } from 'primereact/api';
import './header.css';

import homeVideo from "./../images/Heart.mp4"

import headerImageServices from "./../images/arseny-togulev-DE6rYp1nAho-unsplash.jpg"
import teamImage from "./../images/TEAM5.jpeg"
import imageHeaderStory from "./../images/OFFICE.jpeg"
import imgeHeaderCsr from './../images/CSR2.jpeg'
import Slider from './slider'
import { BsGlobeEuropeAfrica } from "react-icons/bs";

import KFH from "./../images/testimonies/king.png"
import Legacy from "./../images/testimonies/download.png"
import Jubilee from "./../images/testimonies/dental.png"
import Solution from './solution';
import Feature from './features';

const collections = [
  {
    name: "Our Story",
    href: '/about/story',
    imageSrc: imageHeaderStory,
    imageAlt: 'Woman wearing a comfortable cotton t-shirt.',
  },
  {
    name: "Our Solution",
    href: '/services',
    imageSrc: headerImageServices,
    imageAlt: 'Man wearing a comfortable and casual cotton t-shirt.',
  },
  {
    name: 'CSR',
    href: '/philosophy/socially-responsible-company',
    imageSrc: imgeHeaderCsr,
    imageAlt: 'Person sitting at a wooden desk with paper note organizer, pencil and tablet.',
  },
  {
    name: 'Team',
    href: '/about/team',
    imageSrc: teamImage,
    imageAlt: 'Person sitting at a wooden desk with paper note organizer, pencil and tablet.',
  },
]

const value = {
        cssTransition: false,
    };

const solutionData = {
  order:0,
        title: "MARKETPLACE",
        description1: `1. Market access: Our manufacturers and suppliers
        can directly sell to our huge network of hospitals,
        clinics, pharmacies, doctors and healthcare providers
        in Kenya, Rwanda, Burundi and DRC.`,

        description2: `2. Time-saving: One-stop-shop for medical supplies
        (no need to procure from many different suppliers
        anymore)`

    }


    const solutionData1 = {
      order:1,
        title: "Procurement Optimization",
        description1: `1. Procurement optimization: The right medical
products and equipment are always available at
the health facility based on our data-driven
procurement platform`,

        description2: `2. Product optimization: We Increase quality and
affordability of medical products (we aggregate
the demand for our clinics)`

    }

    
const solutionData2 = {
  order:0,
        title: "Asset Lifecycle Management",
        description1: `1. Oversees the complete healthcare asset
management lifecycle using an advanced automated
system. Ensure smooth, cost-effective, and efficient
operations by monitoring, measuring, and managing
all capital assets within your facility.
`,

        description2: `2. Encompassing ad-hoc maintenance, breakdown
maintenance, preventive maintenance, installation,
calibration, and operational training.`

    }

const testimonies = [
  {
    logo: KFH,
    location: 'King Faisal Hospital, Rwanda',
    description: 'Viebeg has an outstanding customer service and a wide range of products that are delivered almost instantly at very attractive prices.',
  },
  {
    logo: Legacy,
    location: 'Legacy Clinics, Rwanda',
    description: 'We have been working with Viebeg for long time and are amazed by its efficient operations and the flexibility of its team.',
  },
  {
    logo: Jubilee,
    location: 'Jubilee Dental Clinic, Rwanda',
    description: 'Viebeg’s online store enables us to order new products whenever we want, from any place at any time and thus enables us to focus more on our customers.',
  },
  
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  return (
    <div className="relative">
    <header>
    <Slider />
    </header>
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-8 pt-16">
    <div className="test_side flex flex-col justify-center">
      <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">Our journey is people</h2>
      <div className="mt-8 text-lg text-gray-500 leading-8">
        <p>
          In developing countries, every minute five people die because of limited
          capacity of medical care. Medical supply and equipment shortage due to weak
          infrastructure and poor procurement processes are the main
        </p>
        <button type="button" class="text-white bg-blue-800 hover:bg-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-5">Read more</button>
      </div>
    </div>
    <div className="image_side">
      <img src="https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="doc" />
    </div>
  </section>

  <section className="flex  flex-col items-center">
  <h2 className="mt-10 mb-8 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">Testmonials</h2>
  <div className="testimonials">

  {testimonies.map(item=>{
    return <div key={item.location} className="bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 testimonials_item">
    <a href="#" className="pb-4">
      <img className="rounded-t-lg p-4" src={item.logo} alt="item.logo" />
    </a>
    <div className="p-5 pt-8">
      <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{item.description}</p>
    </div>
  </div>
  })}
  

</div>

  </section>

  <section className="flex  flex-col items-center">
  <h2 className="mt-10 mb-8 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">Our Statistics</h2>
  <div className="statistics w-full flex flex-wrap">
  {[1,3,4,5,6,7,8,9].map((item)=>{
        return <div className="statistics_item mt-8">
              <div className="statistics_icon flex items-center justify-center"><BsGlobeEuropeAfrica className="text-gray-900" style={{ transform: 'scale(3)' }} /></div>
              <div className="statistics_text text-gray-200">
              <h2>03</h2>
              <p>Countries</p>
              </div>
            </div>
  })}
    
  </div>

  </section>
  
  
  <Solution solutionData={solutionData} />
  <Solution solutionData={solutionData1} />
  <Solution solutionData={solutionData2} />
  <Feature />

  
    <section aria-labelledby="collection-heading" className="-mt-96 relative sm:mt-0 mt-10">
      <h2 id="collection-heading" className="sr-only">
        Collections
      </h2>
      <div className="max-w-md mx-auto grid grid-cols-4 gap-y-6 px-4 sm:max-w-7xl sm:px-6 sm:grid-cols-4 sm:gap-y-0 sm:gap-x-6 lg:px-8 lg:gap-x-8">
        {collections.map((collection) => (
          <Link
            to={collection.href}
            key={collection.name}
            className="group relative h-96 bg-white rounded-lg shadow-xl sm:h-auto sm:aspect-w-5 sm:aspect-h-4"
          >
            <div>
              <div aria-hidden="true" className="absolute inset-0 rounded-lg overflow-hidden">
                <div className="absolute inset-0 overflow-hidden group-hover:opacity-75">
                  <img
                    src={collection.imageSrc}
                    alt={collection.imageAlt}
                    className="w-full h-full object-center object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50" />
              </div>
              <div className="absolute inset-0 rounded-lg p-6 flex items-end justify-center">
                <div>
                  <p aria-hidden="true" className="text-base font-bold text-white">
                    {collection.name}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </div>
  )
}
