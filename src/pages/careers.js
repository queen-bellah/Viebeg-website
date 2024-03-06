import React from "react"

import Layout from "./../components/Layout"
import Hero from "./../components/Hero/Hero"
import imageHeader from "./../images/community.png"
import { SEO } from "./../components/seo"
import TextBlock from "../components/TextBlock"
import FeaturesSection from "../components/FeaturesSection"
import Container from "../components/Container"

const FEATURES = [
  {
    name: "Meaningful Impact",
    description:
      "Contribute to addressing critical health challenges in underserved regions, impacting millions of lives.",
  },
  {
    name: "Innovative Solutions",
    description:
      "Be part of a dynamic team pioneering data-driven approaches to healthcare procurement and delivery.",
  },
  {
    name: "Professional Growth",
    description:
      "Access opportunities for personal and professional development in a supportive and collaborative environment.",
  },
  {
    name: "Diverse Team",
    description:
      "Join a diverse, gender-equity and inclusive team committed to excellence and making a difference.",
  },
]

const Careers = () => (
  <Layout>
    <Hero
      imgUrl={imageHeader}
      title="Join our Community!"
      description="&nbsp;"
    />
    <TextBlock text="At Viebeg Medical, we're on a mission to revolutionize healthcare accessibility and quality in Africa. Join our community of passionate individuals dedicated to making a difference in people's lives. Explore rewarding career opportunities with us!" />

    <Container>
      <h2 className="text-black font-bold text-2xl md:text-3xl tracking-tight text-center pt-12">
        Why Viebeg Medical?
      </h2>
    </Container>
    <FeaturesSection features={FEATURES} />

    <Container className="pb-12 space-y-4 md:pb-16">
      <div className="max-w-xl space-y-4 mx-auto">
        <h2 className="mb-12 text-black font-bold text-3xl tracking-tight text-center">
          How to Apply:
        </h2>
        <p className="text-gray-500 text-lg">
          To embark on a rewarding career journey with Viebeg Medical and become
          a part of our impactful mission in Rwanda, we invite you to submit a
          1-minute presentation video introducing yourself along with your
          resume to{" "}
          <a
            className="text-midnight-blue font-medium hover:opacity-80"
            href="mailto:careers@viebeg.com"
          >
            careers@viebeg.com
          </a>
          .
        </p>
        <p className="text-gray-500 text-lg">
          Show us your creativity, positivity, and passion for making a
          difference ! Please include the position you're applying for in the
          subject line. Together, let's transform healthcare in Africa and
          create a healthier future for all!
        </p>
      </div>
    </Container>
  </Layout>
)

export default Careers

export const Head = () => <SEO title="Careers" />
