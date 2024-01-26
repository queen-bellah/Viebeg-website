import React, { Fragment } from "react"
import clsx from "clsx"

import { Transition, Dialog } from "@headlessui/react"

const Search = ({ isOpen, setIsOpen }) => {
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
          <Dialog.Panel className="w-full max-w-xl flex items-center gap-8">
            <input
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
          </Dialog.Panel>
        </Transition.Child>
      </Dialog>
    </Transition>
  )
}

export default Search
