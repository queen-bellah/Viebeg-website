import React from "react"

import ScrollToTop from "react-scroll-to-top"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css"

import SEO from "../components/seo"
import Header from "../components/Header"
import Featured from "../components/Featured"
import Hero from "../components/Hero"
import ContentBlock from "../components/ContentBlock"
import LogoSection from "../components/LogoSection"
import TestimonialsSection from "../components/TestimonialsSection"
import StatisticsSection from "../components/StatisticsSection"
import SolutionsSection from "../components/SolutionsSection"
import ContactForm from "../components/ContactForm"
import Footer from "../components/Footer"

import logos from "../images/logos"
import partners from "../images/partners"

const customerLogos = [
  logos.logo1,
  logos.logo2,
  logos.logo3,
  logos.logo4,
  logos.logo5,
  logos.logo6,
  logos.logo7,
  logos.logo8,
  logos.logo9,
  logos.logo10,
]

const partnerLogos = [partners.partner1, partners.partner2, partners.partner3]

const IndexPage = () => {
  return (
    <div>
      <Header />
      <div>
        <SEO title="Home" />
        <Hero />
        <div className="space-y-16 lg:space-y-24">
          <ContentBlock
            title="Our journey is people"
            link={{ href: "/our-story", children: "Our Story" }}
            image={{
              src: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?q=80&w=1476&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
          >
            <p>
              In developing countries, every minute five people die because of
              limited capacity of medical care. Medical supply and equipment
              shortage due to weak infrastructure and poor procurement processes
              are the main cause
            </p>
          </ContentBlock>

          <TestimonialsSection />
          <LogoSection title="Join our 600+ customers" images={customerLogos} />
          <StatisticsSection />
          <SolutionsSection />
          <Featured />
          <LogoSection
            title="Our valued partners"
            slick={{ slidesToShow: 2 }}
            images={partnerLogos}
          />
          <ContactForm />
          <Footer />
        </div>
      </div>
      <ScrollToTop
        width={"24px"}
        height={"24px"}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        smooth
      />
    </div>
  )
}

export default IndexPage
