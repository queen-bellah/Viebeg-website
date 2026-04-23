import React from "react"

import Layout from "../../components/Layout"
import Hero from "../../components/Hero/Hero"
import { SEO } from "../../components/seo"
import BgImageTextBlock from "../../components/BgImageTextBlock"
import FeaturesSection from "../../components/FeaturesSection"
import TextBlock from "../../components/TextBlock"

import headerImage from "./../../images/ai.gif"
import Optimizing from "./../../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"
import Button from "../../components/Button"

const FEATURES = [
  {
    name: "Our Service",
    description:
      "Forward Afya, our connected health intelligence platform, ingests 60M+ data points from Rwanda's Ministry of Health HMIS, forecasting disease burden at district level with 85%+ accuracy, and enabling Ministry officials and NGO managers to query infrastructure gaps in natural language. Our Smart Clinic model integrates AI-powered ultrasound (DeepEcho) and AI-powered microscopy (Spotlab) at the facility level, bringing specialist-grade diagnostics to rural clinics without a specialist on site. Our Predictive Maintenance AI agent allows clinic staff to troubleshoot equipment issues remotely in real time.",
  },
  {
    name: "Distinctive Unique Factors",
    description:
      "What sets VIEBEG apart is the integration of physical infrastructure with AI intelligence. We combine operational field presence across 5 countries, AI diagnostic deployment, disease burden forecasting at government scale and predictive maintenance in a single platform. Our data generates a compounding intelligence advantage, every clinic equipped improves the accuracy of our forecasting model for the next deployment.",
  },
  {
    name: "Impact and Benefits",
    description:
      "Viebeg's solutions enhance accessibility, affordability, and quality of healthcare. By offering lower prices, financing options, and better inventory management, we empower healthcare facilities to reach more patients with improved services, ultimately reducing disease burdens and increasing profitability.",
  },
  {
    name: "Current Scale",
    description:
      "VIEBEG now serves 1,100+ healthcare facilities across Rwanda, DRC, Burundi, South Sudan and Kenya, reaching an estimated 3 million patients through VIEBEG-supplied equipment. Our Smart Clinic model is deployed with the Society for Family Health.",
  },
]

const AI = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Artificial Intelligence"
      description="We are building AI that transforms how Africa's health systems plan, procure and deliver care"
      containerWidth="xl"
    />

    <TextBlock text="Every year, billions of dollars are wasted on medical equipment that is misallocated, underutilized or non-functional because health systems lack the intelligence to make better decisions. VIEBEG's AI platform closes that gap. From disease burden forecasting to AI-powered diagnostics, predictive maintenance and agentic supply chain intelligence, we are building the data infrastructure that African health systems need to modernize at scale." />

    <FeaturesSection features={FEATURES} />

    <BgImageTextBlock imageSrc={Optimizing}>
      <h2 className="text-2xl md:text-3xl font-bold">
        Join Us in Shaping the Future of Healthcare AI
      </h2>
      <p>
        At VIEBEG, we build AI that transforms fragmented,
        reactive health procurement into intelligent, 
        evidence-based infrastructure management. 
        Our vision: every government, NGO and healthcare facility in Africa 
        making procurement decisions grounded in real disease data
        and every patient receiving care in a clinic where the equipment 
        actually works. Partner with us to build that future.
      </p>
      <p>
        Partner with us and embark on a journey where data-driven excellence
        meets innovative healthcare solutions.
      </p>
      <Button theme="secondary" href="/contact">
        Contact Us
      </Button>{" "}
    </BgImageTextBlock>
  </Layout>
)

export default AI

export const Head = () => <SEO title="AI" />
