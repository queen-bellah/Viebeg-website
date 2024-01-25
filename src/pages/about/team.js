import React from "react"

import Layout from "./../../components/Layout"
import TeamSection from "./../../components/sections/about/team"
import Hero from "./../../components/Hero/Hero"
import { SEO } from "./../../components/seo"
import teamImage from "./../../images/Teambg.jpg"

const Team = () => (
  <Layout>
    <Hero imgUrl={teamImage} title="Our Team" />
    <TeamSection />
  </Layout>
)

export default Team

export const Head = () => <SEO title="Team" />
