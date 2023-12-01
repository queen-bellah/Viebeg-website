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
import Slider from './slider'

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
    <header>
    <Slider />
    </header>
    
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
