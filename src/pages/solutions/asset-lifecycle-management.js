import React from "react"

import Layout from "../../components/Layout"
import Hero from "../../components/Hero/Hero"
import { SEO } from "../../components/seo"
import BgImageTextBlock from "../../components/BgImageTextBlock"
import Container from "../../components/Container"
import FeaturesSection from "../../components/FeaturesSection"
import Button from "../../components/Button"

import headerImage from "./../../images/asset_lifecycle_management.png"
import Optimizing from "./../../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"

const AUTOMATION = [
  {
    name: "Comprehensive Oversight",
    description:
      "VIEBEG's Predictive Maintenance platform provides real-time visibility across your entire equipment network. From asset registry and maintenance history to predictive failure alerts and remote troubleshooting via our AI-powered maintenance agent. We ensure your equipment keeps running and your patients keep receiving care.",
  },
  {
    name: "Ad-Hoc Maintenance",
    description:
      "Address unexpected maintenance needs promptly, minimizing downtime and ensuring uninterrupted healthcare services.",
  },
  {
    name: "Breakdown Maintenance",
    description:
      "Swiftly respond to equipment breakdowns with our breakdown maintenance solutions, minimizing disruptions and ensuring continuous patient care.",
  },
  {
    name: "Preventive Maintenance",
    description:
      "Our AI-powered maintenance agent allows clinic staff to photograph or describe equipment issues and receive guided troubleshooting in real time, escalating to a biomedical engineer only when necessary. Up to 50% of equipment in Sub-Saharan Africa is non-functional at any time; our platform changes that.",
  },
  {
    name: "Installation and Calibration",
    description:
      "Facilitate hassle-free installation and calibration processes, ensuring that medical equipment operates at peak performance levels.",
  },
  {
    name: "Operational Training",
    description:
      "Empower your healthcare staff with comprehensive operational training, optimizing the use of medical equipment and enhancing overall efficiency.",
  },
]

const AssetLifecycle = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Predictive Maintenance"
      description="Our Predictive Maintenance platform monitors equipment across your entire facility network, tracking asset health, anticipating failures and scheduling preventive servicing before breakdowns occur."
      containerWidth="xl"
    />
    <Container>
      <h2 className="text-black font-bold text-2xl md:text-3xl tracking-tight text-center pt-12">
        Streamlined Operations through Advanced Automation
      </h2>
    </Container>

    <FeaturesSection features={AUTOMATION} row={false} />

    <BgImageTextBlock imageSrc={Optimizing}>
      <h2 className="text-2xl md:text-3xl font-bold">
        Join Us in Transforming Healthcare Procurement
      </h2>
      <p>
     VIEBEG's Predictive Maintenance platform is currently
     deployed across clinics with Society for Family Health
     Rwanda, with a target of 350+ facilities. For NGOs and
     governments, it provides the equipment uptime visibility
     and impact reporting that donors increasingly require.
     For clinic operators, it reduces downtime, extends asset
     lifespan and protects infrastructure investment.
      </p>
      <p>
        Explore the possibilities. Elevate your healthcare facility with VIEBEG
        Medical's Asset Lifecycle Management.
      </p>
      <Button theme="secondary" href="/contact">
        Contact Us
      </Button>
    </BgImageTextBlock>
  </Layout>
)

export default AssetLifecycle

export const Head = () => <SEO title="Asset Lifecycle Management" />
