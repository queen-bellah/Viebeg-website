import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "../components/layout"
import Hero from "../components/hero"
import SEO from "../components/seo"
import Landing from "../components/landing"
const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <Hero />
    <Landing />
  </Layout>
)

export default IndexPage
