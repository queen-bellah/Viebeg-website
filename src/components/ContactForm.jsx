import React, { useEffect, useState } from "react"
import {
  PhoneIcon,
  MailIcon,
  LocationMarkerIcon,
} from "@heroicons/react/outline"

import Button from "./Button"
import Container from "./Container"

import { SOCIALS } from "./Footer"

import Logo from "./../images/logo-white.png"

import companyDetails from "../../companyDetails"

export default function ContactForm() {
  const [subject, setSubject] = useState("Enquiry")
  const [message, setMessage] = useState("")
  const [mailto, setMailto] = useState("")

  const handleChangeSubject = e => {
    setSubject(e.target.value)
  }

  const handleChangeMessage = e => {
    setMessage(e.target.value)
  }

  useEffect(() => {
    const subModified = subject || subject.replace(" ", "+")
    const messageModified = message || message.replace(" ", "+")

    setMailto(
      [
        "mailto:sales@viebeg.com",
        `?subject=${subModified}`,
        `&body=${messageModified}`,
      ].join(""),
    )
  }, [subject, message])

  return (
    <div>
      <Container className="relative">
        <div className="absolute inset-0 filter saturate-0 mix-blend-multiply"></div>
        <div className="relative bg-white shadow-xl lg:rounded-xl">
          <h2 className="sr-only">Contact us</h2>

          <div className="grid grid-cols-1 lg:grid-cols-6">
            <div className="relative overflow-hidden py-10 px-6 col-span-3 lg:col-span-3 bg-midnight-blue text-white lg:rounded-l-xl sm:px-10 xl:p-12">
              <div
                className="absolute inset-0 pointer-events-none sm:hidden"
                aria-hidden="true"
              >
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

              <p className="mt-6 text-base text-indigo-50 max-w-3xl">
                Contact us to learn more about how we make medical supplies
                affordable and accessible.
              </p>

              <div className="space-y-6 mt-8">
                {companyDetails.locations.map(
                  ({ location, telephone, email, address }, index) => {
                    return (
                      <div key={`detail-${index}`}>
                        <p className="uppercase font-semibold">{location}</p>
                        <dl className="space-y-4">
                          <dt>
                            <span className="sr-only">Phone number</span>
                          </dt>
                          <dd className="flex text-base text-indigo-50">
                            <PhoneIcon
                              className="flex-shrink-0 w-6 h-6 text-indigo-200"
                              aria-hidden="true"
                            />
                            <a className="ml-3" href={`tel:${telephone}`}>
                              {telephone}
                            </a>
                          </dd>
                        </dl>
                        <dl className="space-y-4">
                          <dt>
                            <span className="sr-only">Email</span>
                          </dt>
                          <dd className="flex text-base text-indigo-50">
                            <MailIcon
                              className="flex-shrink-0 w-6 h-6 text-indigo-200"
                              aria-hidden="true"
                            />
                            <a className="ml-3" href={`mailto:${email}`}>
                              {email}
                            </a>
                          </dd>
                        </dl>
                        <dl className="space-y-4">
                          <dt>
                            <span className="sr-only">Email</span>
                          </dt>
                          <dd className="flex text-base text-indigo-50">
                            <LocationMarkerIcon
                              className="flex-shrink-0 w-6 h-6 text-indigo-200"
                              aria-hidden="true"
                            />
                            <span className="ml-3">{address.join(", ")}</span>
                          </dd>
                        </dl>
                      </div>
                    )
                  },
                )}
              </div>
              <ul className="mt-8 flex space-x-4" role="list">
                {SOCIALS.map(item => (
                  <li key={item.name}>
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-gray-300 hover:text-gray-400"
                    >
                      <span className="sr-only">{item.name}</span>
                      <item.icon className="h-6 w-6" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-10 px-6 sm:px-10 lg:col-span-3 xl:p-12">
              <h2 className="text-black font-bold text-xl tracking-tight">
                Learn more about our work
              </h2>
              <form
                action="#"
                method="POST"
                className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8"
              >
                {/* <div className="sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Your Email address
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-midnight-blue focus:border-midnight-blue border-gray-300 rounded-md"
                    />
                  </div>
                </div> */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Your Subject
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      onChange={handleChangeSubject}
                      className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-midnight-blue focus:border-midnight-blue border-gray-300 rounded-md"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <div className="flex justify-between">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Your Message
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
                      onChange={handleChangeMessage}
                      className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-midnight-blue focus:border-midnight-blue border border-gray-300 rounded-md"
                      aria-describedby="message-max"
                      defaultValue={""}
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 sm:flex">
                  <Button className="mt-2" element="a" href={mailto}>
                    Submit
                  </Button>
                  {mailto}
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
