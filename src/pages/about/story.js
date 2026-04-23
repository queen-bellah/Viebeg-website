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
      "VIEBEG's integrated platform combines four capabilities: Forward Afya (AI-powered disease burden forecasting and infrastructure gap analysis), Smart Clinic deployment (connected medical equipment with AI diagnostics), Predictive Maintenance (real-time asset management), and VieProcure (our B2B procurement platform). Together, these tools transform how healthcare providers, governments and NGOs plan, procure and sustain health infrastructure.",
  },
  {
    name: "De-risking supply",
    description:
      "To make quality healthcare accessible and affordable in Africa through integrated data intelligence, AI diagnostics and predictive infrastructure management, ensuring that every clinic is equipped with the right tools, receives the right supplies and keeps its equipment working reliably over time.",
  },
  {
    name: "Vision Statement",
    description:
      "To become the leading provider of connected, intelligent healthcare infrastructure, helping clinics, governments and NGO partners plan better, keep equipment running and deliver reliable care in underserved markets across Africa.",
  },
]

const Story = () => (
  <Layout>
    <Hero
      imgUrl={imageHeader}
      title="Our Story"
      containerWidth="xl"
      description="In the past 7 years, we have equipped more than 1,100 hospitals, clinics and healthcare providers across Rwanda, DRC, Burundi, South Sudan and Kenya  and reached an estimated 3 million patients through VIEBEG-supplied equipment. We have grown from a procurement platform into a health infrastructure intelligence company."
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
                    VIEBEG was founded in 2018 by Tobias Reiter (now Chief Partnership & Impact Officer),
                    with Alex Rosen joining as Managing Director in 2023, bringing experience as former Deputy Executive Director of USAID Rwanda.
                    What began as a mission to fix Africa's broken medical supply chains has evolved into a platform combining AI demand forecasting, 
                    Smart Clinic infrastructure, predictive maintenance and connected health intelligence serving 1,100+ facilities across five countries and reaching 3 million+ patients.
                  </p>
                  <p className="mt-6 text-lg text-white">
                   VIEBEG operates across Rwanda, DRC, Burundi, South Sudan and Kenya, with expansion into other countries underway.
                   Strategic investors include Sanofi Impact Fund, J&J Foundation and others.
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
                    Kenya and the Democratic Republic of the Congo,
                    serving 1100+ customers since the company’s launch. Viebeg is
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
