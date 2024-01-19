import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "./../../components/layout"
import Header from "./../../components/headers/with-image"
import SEO from "./../../components/seo"
import headerImage from "./../../images/ibrahim-boran-ZOVj4QkmMBc-unsplash.jpg"
import Combination from "./../../images/marcel-scholte-LPurJnihmQI-unsplash.jpg"
import Office from "./../../images/jacques-dillies-jcav1COVvOc-unsplash.jpg"
import computerImage from './../../images/product3.png'

const stats = [
  { label: 'Health Care Providers', value: '+500' },
  { label: 'Countries', value: '3' },
  { label: 'Employees', value: '28' },
  { label: 'Suppliers', value: '+50' },
]

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <Header
      imgUrl={headerImage}
      title="Business model"
      description="A data-driven procurement platform that makes medical supplies accessible and affordable"
    />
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
              <div className="screenshot center-screen visible-img">
                <img src={computerImage} />
               </div>
            </div>
          </div>

        <div className="prose prose-indigo prose-lg text-gray-500 mx-auto lg:-mt-16">
          
          <ul>
            <li>
              <p>
              <p>
                Our data-driven logistics platform — encompassing shipping, warehousing, last-mile distribution, and inventory management — empowers healthcare facilities to better manage procurement, ensuring that they have the right type and quantities of medical supplies in stock to properly treat patients. 
              </p>
              </p>
            </li>
            <li>
              <p>
              By connecting healthcare providers directly with manufacturers — and thereby removing brokers and middlemen from the value chain — we can generate average cost savings of 40 percent for our customers. 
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
              {stats.map((stat) => (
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
    
    <div className="relative bg-indigo-800 flex justify-center flex-col h-screen">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src={Combination}
          alt=""
        />
        <div className="absolute inset-0 bg-gray-500 mix-blend-multiply" aria-hidden="true" />
      </div>
      <div className="relative mx-12 py-24">
        <p className="text-white max-w-5xl font-medium text-2xl">
          Our combination of flexible financing and on-demand delivery also provide superior accessibility and convenience, enabling us to cater to resource-constrained hospitals and clinics that were previously priced out of the market. 
        </p>
      </div>
    </div>
  </Layout>
)

export default IndexPage
