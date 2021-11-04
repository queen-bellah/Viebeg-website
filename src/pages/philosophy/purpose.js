import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "./../../components/layout"
import Header from "./../../components/headers/with-image"
import SEO from "./../../components/seo"
import headerImage from "./../../images/purpose2.jpg"
import Optimizing from "./../../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"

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
      title="Purpose"
      description="Shortages and unaffordability of medical equipment and supplies are persistent causes of exclusionary and poor-quality care in low-income Africa, resulting in thousands of preventable deaths per year."
    />
    <div className="relative py-16 bg-white overflow-hidden">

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
  </Layout>
)

export default IndexPage
