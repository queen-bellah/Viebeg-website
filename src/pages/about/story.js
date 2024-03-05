import React from "react"

import Layout from "../../components/Layout"
import Hero from "./../../components/Hero/Hero"
import { SEO } from "./../../components/seo"
import FeaturesSection from "./../../components/FeaturesSection"

import imageHeader from "./../../images/OFFICE.jpeg"

import DRCimage from "./../../images/DRC.jpeg"
import Machine from "./../../images/MACHINE2.jpeg"

const features = [
  {
    name: "Our Solution",
    description:
      "Our solution enables healthcare providers to procure transparently and efficiently via our one-stop platform for medical equipment and supplies. Our platform, which features thousands of medical products, connects high-quality, pre-selected manufacturers/suppliers, who store their products in our fulfillment centers, with African healthcare providers.",
  },
  {
    name: "De-risking supply",
    description:
      "To make quality health care accessible and affordable in Africa through our procurement solution, which makes sure that hospitals and clinics offer the right medical services that are needed in the region with state-of-the-art medical products.",
  },
  {
    name: "Contingency plans",
    description:
      "To become the leading data-driven supplier of medical products and equipment in hard to serve markets.",
  },
]

const Story = () => (
  <Layout>
    <Hero
      imgUrl={imageHeader}
      title="Our Story"
      containerWidth="xl"
      description="In the past 6 years, we have helped more than 1000 hospitals, clinics and healthcare providers to procure automatically transparently and efficiently."
    />
    <FeaturesSection features={features} />
    <div className="bg-white pt-16 lg:py-24">
      <div className="pb-16 bg-midnight-blue rounded-xl shadow-xl lg:mx-auto lg:max-w-6xl lg:pb-0 lg:z-10 lg:relative">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="relative lg:-my-16">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1/2 bg-white lg:hidden"
            />
            <div className="mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:p-0 lg:h-full">
              <div className="aspect-w-10 aspect-h-6 rounded-xl shadow-xl overflow-hidden sm:aspect-w-16 sm:aspect-h-7 lg:aspect-none lg:h-full">
                <img
                  className="object-cover lg:h-full lg:w-full"
                  src={DRCimage}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="mt-12 lg:m-0 lg:col-span-2 lg:px-8">
            <div className="mx-auto max-w-md px-4 sm:max-w-2xl sm:px-6 lg:px-0 lg:py-20 lg:max-w-none">
              <blockquote>
                <div>
                  <p className="mt-6 text-lg text-white">
                    Viebeg Technologies was founded in 2018 by Chief Executive
                    Officer Tobias Reiter, who has prior experience building
                    AI-driven platforms, and Chief Commercial Officer Alex
                    Musyoka, who has sales and operations experience through
                    senior roles at East Africa’s largest medical supply
                    companies.
                  </p>
                  <p className="mt-6 text-lg text-white">
                    As AI enthusiasts and entrepreneurs, Alex and Tobias became
                    aware of the shortage of quality in-time medical supply in
                    Africa and its consequences, namely millions of casualties
                    per year. Seeing the immense potential of technology in
                    solving this tragic problem, our company was born.
                  </p>
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-white pt-16 lg:py-24 mb-8">
      <div className="pb-16 bg-midnight-blue rounded-xl shadow-xl lg:mx-auto lg:max-w-6xl lg:pb-0 lg:z-10 lg:relative">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="relative lg:-my-16">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1/2 bg-white lg:hidden"
            />
            <div className="mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:p-0 lg:h-full">
              <div className="aspect-w-10 aspect-h-6 rounded-xl shadow-xl overflow-hidden sm:aspect-w-16 sm:aspect-h-7 lg:aspect-none lg:h-full">
                <img
                  className="object-cover lg:h-full lg:w-full"
                  src={Machine}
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
                    Viebeg has already established a commercial presence in
                    Kenya, Burundi and the Democratic Republic of the Congo,
                    serving 1000+ customers since the company’s launch. Viebeg is
                    targeting an underserved $4B+ market in East and Central
                    Africa, with the Covid-19 pandemic augmenting the need to
                    strengthen medical supply chains across the region and
                    bolstering demand for essential supplies.
                  </p>
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Layout>
)

export default Story

export const Head = () => <SEO title="Our Story" />
