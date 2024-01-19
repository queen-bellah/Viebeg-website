import React from "react"
import ScrollToTop from "react-scroll-to-top"

import "./header.css"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css"

import Feature from "./features"
import Hero from "./Hero"
import ContentBlock from "./ContentBlock"
import LogoSection from "./LogoSection"
import TestimonialsSection from "./TestimonialsSection"
import StatisticsSection from "./StatisticsSection"
import SolutionsSection from "./SolutionsSection"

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

export default function IndexContent() {
  return (
    <>
      <Hero />

      <div className="space-y-20">
        <ContentBlock
          title="Our journey is people"
          link={{ href: "/our-story", children: "Read More" }}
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
        <Feature />
        <LogoSection title="Our valued partners" images={partnerLogos} />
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
    </>
  )
}
