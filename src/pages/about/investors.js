import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "./../../components/layout"
import Testimonials from "./../../components/testimonials"
import Header from "./../../components/headers/with-image"
import imageHeader from "./../../images/cytonn-photography-vWchRczcQwM-unsplash.jpg"
import SEO from "./../../components/seo"

import Investors from "./../../components/investors"

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />

    <Header
      imgUrl={imageHeader}
      title="Our Investors and Accelerators"
      description="&nbsp;"
    />
    <Investors />
    {/* <div className="bg-gray-100">
      <div className="max-w-2xl mx-auto text-center py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          <span className="block">Invest in us to make medical supply available in Africa</span>
        </h2>
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-md shadow">
            <a
              href="#"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Get started
            </a>
          </div>
          <div className="ml-3 inline-flex">
            <a
              href="#"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </div> */}
  </Layout>
)

export default IndexPage
