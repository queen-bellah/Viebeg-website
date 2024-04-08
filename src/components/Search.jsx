import React, { Fragment, useEffect, useState } from "react"
import clsx from "clsx"

import { Transition, Dialog } from "@headlessui/react"
import { Link } from "gatsby"

const PAGES = [
  {
    name: "Business Model",
    href: "/philosophy/business-model",
  },
  { name: "Artificial Intelligence", href: "/philosophy/ai" },
  { name: "Purpose", href: "/philosophy/purpose" },
  {
    name: "CSR",
    href: "/philosophy/corporate-social-responsiblity",
  },
  {
    name: "Procurement Optimization",
    href: "/solutions/procurement-optimization",
  },
  {
    name: "Asset Lifecycle Management",
    href: "/solutions/asset-lifecycle-management",
    keywords: [
      "installation and calibration",
      "advanced automation",
      "breakdown mantainence",
      "biomedical engineering",
    ],
  },
  { name: "Financing Solutions", href: "/solutions/financing-solutions" },

  { name: "Our Story", href: "/about/story" },
  { name: "Our Investors", href: "/about/investors" },
  { name: "Media", href: "/about/media" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "/careers" },
]

const Search = ({ isOpen, setIsOpen }) => {
  const [query, setQuery] = useState(null)
  const [results, setResults] = useState([])

  const changeHandler = e => {
    setQuery(e.target.value.toLowerCase())
    setResults(
      PAGES.filter(
        page =>
          page.name.toLowerCase().includes(query) || page.href.includes(query),
      ),
    )
  }

  useEffect(() => {
    if (query === "") {
      setResults([])
    }
  }, [query])

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        onClose={() => setIsOpen(false)}
        className={clsx(
          "bg-midnight-blue-950/95 fixed top-0 p-4 left-0 w-full h-full z-50 text-white flex items-center justify-center",
          "hidden" && !isOpen,
        )}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0 scale-95"
          enterTo="opacity-100 scale-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          <Dialog.Panel>
            <div className="w-full max-w-xl flex items-center gap-8">
              <input
                onChange={changeHandler}
                placeholder="Search..."
                type="text"
                className="placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:ring-transparent text-3xl text-white text-center focus:border-transparent focus:border-b-white bg-transparent border-transparent border-b-white/60 w-full"
              />
              <button
                aria-label="Close"
                className="text-3xl h-12 w-12 flex items-center justify-center"
                onClick={() => setIsOpen(false)}
              >
                &times;
              </button>
            </div>

            <p className="mt-8 text-2xl font-medium">Results:</p>
            <ul>
              {results.length < 1 && <li className="mt-2">No results found</li>}
              {results?.map(result => (
                <li key={result.href}>
                  <Link
                    className="hover:opacity-80 transition py-2 inline-block"
                    to={result.href}
                  >
                    {result.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Dialog.Panel>
        </Transition.Child>
      </Dialog>
    </Transition>
  )
}

export default Search
