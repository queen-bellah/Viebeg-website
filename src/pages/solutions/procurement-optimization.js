import React from "react"

import Layout from "../../components/Layout"
import Hero from "../../components/Hero/Hero"
import { SEO } from "../../components/seo"
import TextBlock from "../../components/TextBlock"
import FeaturesSection from "../../components/FeaturesSection"
import Container from "../../components/Container"
import Button from "../../components/Button"
import BgImageTextBlock from "../../components/BgImageTextBlock"

import headerImage from "./../../images/joshua-mayo-MCIm2A6hLXs-unsplash.jpg"
import laptopImage from "./../../images/woman-on-laptop.jpg"
import laptopImage2 from "./../../images/woman-on-laptop-2.jpg"

const DEMAND = [
  {
    name: "Health Demand Simulation Model",
    description:
      "Harness the power of our Health Demand Simulation Model for accurate health demand prediction. By forecasting health demand in each region, healthcare providers can proactively identify optimal investments in their infrastructure, ensuring the availability of essential medical products and equipment.",
  },
  {
    name: "Real-Time Availability",
    description:
      "Our data-driven optimization models guarantee that the right medical products and equipment are always available when needed. Enhance operational efficiency and patient care by eliminating shortages and delays.",
  },
]

const QUALITY = [
  {
    name: "Aggregate Demand for Quality",
    description:
      "VIEBEG aggregates demand from 1,100+ healthcare providers across five countries, securing competitive pricing from vetted international manufacturers and AI diagnostic device partners,  including DeepEcho (AI ultrasound) and Spotlab (AI microscopy).",
  },
  {
    name: "Streamlined Procurement",
    description:
      "Our platform optimizes the procurement process, ensuring that clinics and hospitals have access to a diverse range of medical products that meet both quality and budgetary requirements.",
  },
]

const ProcurementOptimization = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Procurement Optimization"
      description="We combine AI-powered disease burden forecasting with intelligent procurement, ensuring the right equipment reaches the right facilities at the right time, reducing procurement costs by up to 30%."
    />
    <TextBlock
      text="Our procurement platform, powered by Forward Afya's disease burden forecasting and the Health Demand Simulation Model, transforms procurement from reactive guesswork into evidence-based infrastructure planning. Governments, NGOs and healthcare providers use our intelligence layer to identify where equipment is most needed, before purchasing a single item."
    />
    <Container>
      <h2 className="text-black font-bold text-2xl md:text-3xl tracking-tight text-center pt-12">
        Data-Driven Demand Prediction
      </h2>
    </Container>

    <FeaturesSection features={DEMAND} row={false} />

    <img src={laptopImage} className="mx-auto" />

    <Container>
      <h2 className="text-black font-bold text-2xl md:text-3xl tracking-tight text-center pt-12">
        Access to Best Prices Through Aggregated Demand
      </h2>
    </Container>

    <FeaturesSection features={QUALITY} row={false} />

    <BgImageTextBlock imageSrc={laptopImage2}>
      <h2 className="text-2xl md:text-3xl font-bold">
        Join us in making a difference in healthcare today
      </h2>
      <p>
        Our platform integrates with real-time facility data and connected device
        telemetry to ensure the right products are always available.
        Shortages are flagged before they occur. Procurement decisions
        are grounded in actual utilization data, not assumptions.
      </p>
      <p>
        Forward Afya ingests nine years of Ministry of Health HMIS data
        (60 million data points) to forecast disease burden by district
        across 60+ disease categories.With 85%+ forecasting accuracy, 
        it tells procurement officers exactly what to buy, where to send it and when,  reducing procurement waste and cost by up to 30%.
      </p>
      <Button theme="secondary" href="/contact">
        Contact Us
      </Button>
    </BgImageTextBlock>
  </Layout>
)

export default ProcurementOptimization

export const Head = () => <SEO title="Procurement Optimization" />
