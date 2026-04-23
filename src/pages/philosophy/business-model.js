import React from "react"

import Layout from "./../../components/Layout"
import Hero from "./../../components/Hero/Hero"
import { SEO } from "./../../components/seo"
import StatisticsSection from "../../components/StatisticsSection"

import headerImage from "./../../images/ibrahim-boran-ZOVj4QkmMBc-unsplash.jpg"
import Combination from "./../../images/marcel-scholte-LPurJnihmQI-unsplash.jpg"
import computerImage from "./../../images/product3.png"
import BgImageTextBlock from "../../components/BgImageTextBlock"

const BusinessModel = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Business model"
      description="An integrated health infrastructure intelligence platform, combining AI demand forecasting, Smart Clinic deployment, predictive maintenance and flexible financing to modernize health systems across Africa."
    />
    <div className="relative py-16 overflow-hidden">
      <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full">
        <div
          className="relative h-full text-lg max-w-prose mx-auto"
          aria-hidden="true"
        >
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
                <rect
                  x={0}
                  y={0}
                  width={4}
                  height={4}
                  className="text-dodger-blue/20"
                  fill="currentColor"
                />
              </pattern>
            </defs>
            <rect
              width={404}
              height={384}
              fill="url(#74b3fd99-0a6f-4271-bef2-e80eeafdf357)"
            />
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
                <rect
                  x={0}
                  y={0}
                  width={4}
                  height={4}
                  className="text-dodger-blue/20"
                  fill="currentColor"
                />
              </pattern>
            </defs>
            <rect
              width={404}
              height={384}
              fill="url(#f210dbf6-a58d-4871-961e-36d5016a0f49)"
            />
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
                <rect
                  x={0}
                  y={0}
                  width={4}
                  height={4}
                  className="text-dodger-blue/20"
                  fill="currentColor"
                />
              </pattern>
            </defs>
            <rect
              width={404}
              height={384}
              fill="url(#d3eb07ae-5182-43e6-857d-35c643af9034)"
            />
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
            VIEBEG's business model integrates four product lines that reinforce each other through shared data infrastructure.
            VieProcure connects 1,100+ healthcare providers directly to vetted manufacturers, generating cost savings of up to 30% by eliminating middlemen.
            Forward Afya forecasts disease burden and infrastructure gaps,  enabling evidence-based procurement and investment planning for governments and NGOs.
            Our Smart Clinic model deploys integrated units combining AI ultrasound, AI microscopy, clinical decision support and predictive maintenance as a single infrastructure package.
            Recurring revenue streams include Predictive Maintenance subscriptions, Forward Afya platform licensing and equipment financing margins, creating financial stability alongside equipment sales.

          </p>
        </div>

        <div className="lg:mt-12">
          <div
            className="laptop-container"
            style={{
              background:
                "url(https://www.tempus.com/wp-content/themes/tempus-theme/dist/images/MacBook-Template-sm.png) 50% no-repeat",
            }}
          >
            <div className="screenshot center-screen visible-img">
              <img src={computerImage} />
            </div>
          </div>
        </div>

        {/* <div className="prose prose-indigo prose-lg text-gray-500 mx-auto lg:-mt-16"> */}
          {/* <ul> */}
            {/* <li>
              Our data-driven logistics platform — encompassing shipping,
              warehousing, last-mile distribution, and inventory management —
              empowers healthcare facilities to better manage procurement,
              ensuring that they have the right type and quantities of medical
              supplies in stock to properly treat patients.
            </li> */}
            {/* <li>
              By connecting healthcare providers directly with manufacturers —
              and thereby removing brokers and middlemen from the value chain —
              we can generate average cost savings of 40 percent for our
              customers.
            </li> */}
          {/* </ul> */}
        {/* </div> */}
      </div>
    </div>

    <StatisticsSection />
    <BgImageTextBlock imageSrc={Combination}>
      Our combination of Forward Afya demand intelligence, flexible BNPL financing,
      Bank of Kigali equipment financing and on-demand last-mile delivery, including
      to Eastern DRC and South Sudan, makes high-quality healthcare infrastructure
      accessible even to the most resource-constrained facilities.
    </BgImageTextBlock>
  </Layout>
)

export default BusinessModel

export const Head = () => <SEO title="Business Model" />
