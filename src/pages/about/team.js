import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "./../../components/layout"
import Team from "./../../components/sections/about/team"
import Header from "./../../components/headers/with-image"
import SEO from "./../../components/seo"
import teamImage from "./../../images/Teambg.jpg"

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <Header
      imgUrl={teamImage}
      title="Our Team"
      // description="Mattis amet hendrerit dolor, quisque lorem pharetra. Pellentesque lacus nisi urna, arcu sociis eu. Orci vel lectus nisl eget eget ut consectetur. Sit justo viverra non adipisicing elit distinctio."
    />
    <Team />
  </Layout>
)

export default IndexPage
