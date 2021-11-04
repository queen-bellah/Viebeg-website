import React from "react"
import { Link } from "gatsby"
import ReactPlayer from "react-player"

import Layout from "./../../components/layout"
import Header from "./../../components/headers/with-image"
import SEO from "./../../components/seo"
import { CheckIcon } from '@heroicons/react/outline'
import headerImage from './../../images/AI2.jpg'

const features = [
  {
    name: 'Autonomous supply',
    description: 'We collect data via our inventory management software and our online marketplace that are included in all our shipped products and through our automated solution, make sure that for each product, sufficient minimum quantities are always available at the hospital.',
  },
  {
    name: 'De-risking supply',
    description: 'Advanced pattern mining, pattern recognition and anomaly detection for early warning systems (outbreaks of disease, civil wars or climate events) and reasoning systems for adaptive autonomous real time decisions',
  },
  {
    name: 'Contingency plans',
    description: 'Our fully automated AI-powered procurement system adapts to highly contextual situations. This means that we use reasoning algorithms, not just pattern learning. AI that can reason about the unprecedented.',
  },
  
]

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <Header
      imgUrl={headerImage}
      title="Artificial Intelligence"
      description="We are building AI that puts an end to preventable deaths in Africa"
    />
    <div className="relative py-16 bg-blue-50 text-center overflow-hidden">
      
      <div className="relative px-4 sm:px-6 lg:px-8">
        
        <div className="mt-6 prose prose-indigo prose-lg text-gray-500 mx-auto">
          <p>
          We build AI to anticipate shocks of all kinds, from supply shocks to climate events, to civil unrest, to ultimately deliver live-saving health products in challenging environments, just in time. 
          </p>
          <center>
            <ReactPlayer
              url="https://youtu.be/XPaxANkTMdE"
            />
            {/* <figcaption>Sagittis scelerisque nulla cursus in enim consectetur quam.</figcaption> */}
          </center>
          
        </div>
      </div>
    </div>
    <div className="bg-white relative overflow-hidden">
      
    <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full">
        <div className="relative h-full text-lg max-w-prose mx-auto" aria-hidden="true">
          <svg
            className="absolute top-12 left-full transform translate-x-32"
            width={404}
            height={384}
            fill="none"
            viewBox="0 0 404 384"
          >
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
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-16 lg:px-8">
          {features.map((feature) => (
              <div key={feature.name} className="lg:grid lg:grid-cols-5 lg:gap-x-8 py-8"> 
                <div className="text-right mr-4 lg:col-span-2">
                  <p className="text-lg uppercase font-medium text-primary after:bg-gray-900 ">{feature.name}</p>
                  <hr className="inline-block bg-primary border-0 h-1 w-24 md:w-24" />
                </div>
                <div className="lg:mt-0 lg:col-span-3">
                  <p className="text-lg text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
        
      </div>
    </div>
  </Layout>
)

export default IndexPage
