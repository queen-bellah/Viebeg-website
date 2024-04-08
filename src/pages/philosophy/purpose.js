import React from "react"

import Layout from "./../../components/Layout"
import Hero from "./../../components/Hero/Hero"
import { SEO } from "./../../components/seo"
import BgImageTextBlock from "../../components/BgImageTextBlock"

import headerImage from "./../../images/purpose2.jpg"
import Optimizing from "./../../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"

const Purpose = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Purpose"
      description="Shortages and unaffordability of medical equipment and supplies are persistent causes of exclusionary and poor-quality care in low-income Africa, resulting in thousands of preventable deaths per year."
      containerWidth="xl"
    />
    <div className="relative py-16 bg-white overflow-hidden">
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
        </div>
      </div>
      <div className="relative px-4 sm:px-6 lg:px-8">
        <div className="mt-6 prose prose-indigo prose-lg text-gray-500 mx-auto">
          <p className="text-2xl">
            Accessibility and affordability are still the biggest challenge to
            healthcare delivery in Africa, given broken supply chain, the
            financial constrains and{" "}
            <span className="text-midnight-blue font-bold">
              poor stock management by private and public health care providers
            </span>
            .
          </p>
          <p>
            Even though only 17 % of the world’s population live in Africa,
            Africa shares 30% of the world’s disease burden. 67% of
            disease-related deaths can be attributed to preventable causes and
            the broken supply chain of medical supply in Africa.{" "}
          </p>
          <p>
            More than 50% of Africans don‘t have access to decent medical supply
            in part because they live in places that are hard to serve with
            traditional methods.
          </p>
        </div>
      </div>
    </div>

    <BgImageTextBlock imageSrc={Optimizing}>
      By optimizing medical supply through our AI-powered Inventory Management
      and Procurement System for hospitals, VIEBEG will make healthcare
      affordable and accessible all over Africa and save millions of lives.
      We’re building a massive distribution system for medical products and
      equipment and we believe we will also do a lot of good.
    </BgImageTextBlock>
  </Layout>
)

export default Purpose

export const Head = () => <SEO title="Purpose" />
