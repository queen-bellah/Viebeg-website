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

import { CUSTOMER_LOGOS, PARTNER_LOGOS } from "../../logos"

import ourJourneyImage from "../images/our_journey.webp"

const IndexPage = () => (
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
            src: ourJourneyImage,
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
        <LogoSection title="Join our 600+ customers" images={CUSTOMER_LOGOS} />
        <StatisticsSection />
        <SolutionsSection />
        <Featured />
        <LogoSection
          title="Our valued partners"
          slick={{ slidesToShow: 2 }}
          images={PARTNER_LOGOS}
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

export default IndexPage
