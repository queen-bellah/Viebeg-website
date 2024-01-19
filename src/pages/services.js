import React from "react"

import Layout from "../components/layout"
import AnchorNav from "../components/anchorNav"
import Header from "../components/headers/fullscreen"
import TestimonialsSection from "../components/TestimonialsSection"
import SEO from "../components/seo"
import Count from "./../images/ibrahim-boran-ZOVj4QkmMBc-unsplash.jpg"
import headerImage from "./../images/arseny-togulev-DE6rYp1nAho-unsplash.jpg"

const stats = [
  { label: "Countries of operation", value: "3" },
  { label: "Products", value: "1000" },
  { label: "Boxes Shipped Daily", value: "125" },
  { label: "Supplier Partners", value: "49" },
  { label: "Distribution Centers", value: "2" },
  { label: "Order Fulfillment Rate", value: "100%" },
]

const sectionItems = [
  {
    slug: "establish-clinic",
    title: "Establish your clinic",
    description:
      "We believe that every customer is unique and requires a specific, tailored solution. Our trusted experts help you to select the best products for your clinic among our extensive network of pre-selected suppliers.",
  },
  {
    slug: "maintain-clinic",
    title: "Mantain your clinic",
    description:
      "Our data-driven procurement and inventory management platform ensures that you always have the right type and quantities of medical supplies in stock and our team of highly skilled engineers service your equipment to properly treat patients.",
  },
  {
    slug: "expand-clinic",
    title: "Expand your clinic",
    description:
      "Let our team of experienced advisors help you stay ahead of the latest developments in health care. Our innovative financial solutions make high quality medical equipment affordable to everyone.",
  },
]

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <Header
      imgUrl={headerImage}
      title="Get medical supplies on time at affordable prices"
      // description="Get medical supplies on time at affordable prices"
    />
    <div className="bg-white" id="serviceBody">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <div className="lg:grid grid-cols-12 ">
          <AnchorNav items={sectionItems} />
          <div className="col-span-10">
            {sectionItems.map(item => (
              <div
                key={item.slug}
                id={item.slug}
                className="lg:grid lg:grid-cols-6 lg:gap-x-8 pb-24"
              >
                <div className="text-right mr-4 lg:col-span-2">
                  <p className="text-lg uppercase font-bold text-gray-700 after:bg-gray-900 ">
                    {item.title}
                  </p>
                </div>
                <div className="lg:mt-0 lg:col-span-4">
                  <p className="text-lg text-gray-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="bg-gray-400">
      <div className="relative">
        <div className="relative py-24 px-8 overflow-hidden lg:px-16">
          <div className="absolute inset-0 opacity-50 filter saturate-0 mix-blend-multiply">
            <img src={Count} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative lg:col-span-1">
            <dl className="my-5 text-center sm:max-w-8xl sm:mx-auto sm:grid sm:grid-cols-6 sm:gap-8">
              {stats.map(stat => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-2 text-lg leading-2 font-medium text-gray-200">
                    {stat.label}
                  </dt>
                  <dd className="order-1 text-5xl font-extrabold text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>

    <TestimonialsSection />
  </Layout>
)

export default IndexPage
