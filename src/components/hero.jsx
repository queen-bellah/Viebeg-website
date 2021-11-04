/* This example requires Tailwind CSS v2.0+ */
import React, { Fragment } from 'react'
import { Link } from 'gatsby'
import { Popover, Transition } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/solid'

import homeVideo from "./../images/Heart.mp4"

import headerImageServices from "./../images/arseny-togulev-DE6rYp1nAho-unsplash.jpg"
import teamImage from "./../images/TEAM5.jpeg"
import imageHeaderStory from "./../images/OFFICE.jpeg"
import imgeHeaderCsr from './../images/CSR2.jpeg'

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

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  return (
    <div className="relative">
    <div aria-hidden="true" className="hidden absolute inset-0 sm:flex sm:flex-col">
      <div className="flex-1 relative w-full bg-gray-800">
        <div className="absolute inset-0 overflow-hidden">
        <video
                    className="h-full w-full object-cover" 
                    playsInline="playsinline" 
                    autoPlay="autoplay" 
                    muted="muted" 
                    loop="loop">
                    <source src={homeVideo} type="video/mp4" />
                  </video>
        </div>
        <div className="absolute inset-0 bg-gray-900 opacity-50" />
      </div>
      <div className="w-full bg-white h-32 md:h-40 lg:h-48" />
    </div>
    {/* Background image and overlap */}
    <div aria-hidden="true" className="hidden absolute inset-0 sm:flex sm:flex-col">
      <div className="flex-1 relative w-full bg-gray-800">
        <div className="absolute inset-0 overflow-hidden">
        <video
                    className="h-full w-full object-cover" 
                    playsInline="playsinline" 
                    autoPlay="autoplay" 
                    muted="muted" 
                    loop="loop">
                    <source src={homeVideo} type="video/mp4" />
                  </video>
        </div>
        <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-70" />
      </div>
      <div className="w-full bg-white h-32 md:h-40 lg:h-48" />
    </div>

    <div className="relative max-w-3xl mx-auto pb-64 px-4 text-center sm:pb-0 sm:px-6 lg:px-8">
      {/* Background image and overlap */}
      <div aria-hidden="true" className="absolute inset-0 flex flex-col sm:hidden">
        <div className="flex-1 relative w-full bg-gray-800">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://tailwindui.com/img/ecommerce-images/home-page-04-hero-full-width.jpg"
              alt=""
              className="w-full h-full object-center object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-70" />
        </div>
        <div className="w-full bg-white h-48" />
      </div>
      <div className="relative py-48">
      <h1 className="text-center text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
                    <span className="block text-white">Viebeg</span>
                  </h1>
                  <p className="mt-6 max-w-lg mx-auto text-center text-xl text-indigo-200 sm:max-w-3xl">
                    A diversity of products for a diversity of health care needs
                  </p>
      </div>
    </div>

    <section aria-labelledby="collection-heading" className="-mt-96 relative sm:mt-0">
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
