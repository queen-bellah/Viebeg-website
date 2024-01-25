import React from "react"

import Layout from "./../../components/Layout"
import Hero from "./../../components/Hero/Hero"
import imageHeader from "./../../images/cytonn-photography-vWchRczcQwM-unsplash.jpg"
import { SEO } from "./../../components/seo"

import InvestorsSection from "./../../components/investors"

const Investors = () => (
  <Layout>
    <Hero
      imgUrl={imageHeader}
      title="Our Investors and Accelerators"
      description="&nbsp;"
    />
    <InvestorsSection />
  </Layout>
)

export default Investors

export const Head = () => <SEO title="Investors" />
