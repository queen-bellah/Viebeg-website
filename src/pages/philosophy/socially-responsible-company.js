import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "./../../components/layout"
import Header from "./../../components/headers/with-image"
import SEO from "./../../components/seo"
import imgeHeader from './../../images/CSR2.jpeg'

import CSR from "./../../images/CSR2.jpeg"
import CSR1 from "./../../images/VIEBEGCSR4.jpg"
import Role from "./../../images/annie-spratt-cVEOh_JJmEE-unsplash-3.jpg"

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
      imgUrl={imgeHeader}
      title="Corporate Citizenship"
      description="How we fulfill our responsibilities as a Corporate Citizen"
    />
    
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* <p className="max-w-2xl mx-auto mt-1 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-4xl">
            What is the role and responsibility of a for-profit company?
          </p>
          <p className="max-w-5xl mt-5 mx-auto text-xl text-gray-500">
          
          </p> */}
        </div>
      </div>
    </div>

    <div className="bg-white pt-16 lg:py-24">
      <div className="pb-16 bg-indigo-600 rounded-xl shadow-xl lg:mx-auto lg:max-w-6xl lg:pb-0 lg:z-10 lg:relative">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="relative lg:-my-16">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-white lg:hidden" />
            <div className="mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:p-0 lg:h-full">
              <div className="aspect-w-10 aspect-h-6 rounded-xl shadow-xl overflow-hidden sm:aspect-w-16 sm:aspect-h-7 lg:aspect-none lg:h-full">
                <img
                  className="object-cover lg:h-full lg:w-full"
                  src={Role}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="mt-12 lg:m-0 lg:col-span-2 lg:px-8">
            <div className="mx-auto max-w-md px-4 sm:max-w-2xl sm:px-6 lg:px-0 lg:py-20 lg:max-w-none">
              <blockquote>
                <div>
                <p className="max-w-2xl mx-auto text-3xl font-extrabold text-white sm:text-4xl sm:tracking-tight lg:text-3xl">
                  What is the role and responsibility of a for-profit company?
                </p>
                  <p className="mt-6 text-lg text-white">
                  Viebeg Medical was founded based on the belief that can and must fulfill our responsibilities as a corporate citizen by having a positive impact on our local communities and giving back to the professions we serve. Thus, our focus at Viebeg Medical is on our commitment to Corporate Social Responsibility.
                  </p>
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="relative bg-white pt-16 pb-32 overflow-hidden">
      <div className="bg-white pt-16 lg:py-24">
        <div className="pb-16 bg-indigo-600 rounded-xl shadow-xl lg:mx-auto lg:max-w-6xl lg:pb-0 lg:z-10 lg:relative">
          <div className="lg:grid lg:grid-cols-3 lg:gap-8">
            <div className="relative lg:-my-16">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-white lg:hidden" />
              <div className="mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:p-0 lg:h-full">
                <div className="aspect-w-10 aspect-h-6 rounded-xl shadow-xl overflow-hidden sm:aspect-w-16 sm:aspect-h-7 lg:aspect-none lg:h-full">
                  <img
                    className="object-cover lg:h-full lg:w-full"
                    src={CSR}
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div className="mt-12 lg:m-0 lg:col-span-2 lg:px-16 lg:row-start-1 lg:col-start-1">
              <div className="mx-auto max-w-md px-4 sm:max-w-2xl sm:px-6 lg:px-0 lg:py-20 lg:max-w-none">
                <blockquote>
                  <div>
                    <p className="mt-6 text-lg text-white">
                    What is the role and responsibility of a for-profit company? Viebeg Medical was founded based on the belief that can and must fulfill our responsibilities as a corporate citizen by having a positive impact on our local communities and giving back to the professions we serve. Thus, our focus at Viebeg Medical is on our commitment to Corporate Social Responsibility.
                    </p>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="relative bg-indigo-800 flex justify-center flex-col h-screen">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src={CSR1}
          alt=""
        />
        <div className="absolute inset-0 bg-gray-400 mix-blend-multiply" aria-hidden="true" />
      </div>
      <div className="relative max-w-3xl mx-12 py-24">
      <div className="flex flex-col bg-white rounded-2xl shadow-xl">
              <div className="flex-1 relative  p-12">
                <p className="text-xl text-gray-500">Our business practices reflect our commitment to having a positive impact on the African continent. We aim to positively impact health all around Africa by aligning our strengths as a business with the needs of society. We want to learn and grow together by serving our community
                </p><p className="text-xl pt-2 text-gray-500">
                As a strong corporate citizen we do not only solely focus on our core business activities but also highly on contributing to our local community and creating a positive global social impact.
                </p>
              </div>
            </div>
      </div>
    </div>

  </Layout>
)

export default IndexPage
