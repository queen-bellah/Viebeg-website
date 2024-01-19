import React from "react"

import Layout from "./../../components/layout"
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
  </Layout>
)

export default IndexPage
