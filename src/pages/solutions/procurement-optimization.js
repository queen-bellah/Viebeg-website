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
      "VIEBEG Medical increases the quality and affordability of medical products by aggregating demand from our extensive network of 1000+ healthcare providers. Benefit from collective demand to secure high-quality products at competitive prices.",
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
      description="We are building AI that puts an end to preventable deaths in Africa"
    />
    <TextBlock
      text="We build AI to anticipate shocks of all kinds, from supply shocks to
          climate events, to civil unrest, to ultimately deliver live-saving
          health products in challenging environments, just in time."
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
        Our data-driven platform, fortified by the Health Demand Simulation
        Model, ensures optimal acquisition of medical equipment and supplies. Be
        part of a team that guarantees the right products are always available,
        at the right time, and at the best prices.
      </p>
      <p>
        Harness the power of our Health Demand Simulation Model for accurate
        prediction of health demand, and join us in proactively identifying
        optimal investments in healthcare infrastructure.
      </p>
      <Button theme="secondary" href="/contact">
        Contact Us
      </Button>
    </BgImageTextBlock>
  </Layout>
)

export default ProcurementOptimization

export const Head = () => <SEO title="Procurement Optimization" />
