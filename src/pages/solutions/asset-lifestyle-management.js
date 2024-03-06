import React from "react"

import Layout from "./../../components/Layout"
import Hero from "./../../components/Hero/Hero"
import { SEO } from "./../../components/seo"
import BgImageTextBlock from "../../components/BgImageTextBlock"
import Container from "../../components/Container"
import FeaturesSection from "../../components/FeaturesSection"
import Button from "../../components/Button"

import headerImage from "./../../images/asset_lifestyle_management.png"
import Optimizing from "./../../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"

const AUTOMATION = [
  {
    name: "Comprehensive Oversight",
    description:
      "Our solution provides complete oversight of the healthcare asset management lifecycle. From ad-hoc maintenance to operational training, we ensure smooth, cost-effective, and efficient operations.",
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
      "Proactively manage asset health with preventive maintenance, extending the lifespan of equipment and reducing long-term costs.",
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

const AssetLifestyle = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Asset Lifestyle Management"
      description="Explore the capabilities of our Asset Lifecycle Management system"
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
        Experience the future of healthcare asset management with VIEBEG
        Medical. Our cutting-edge technology, data-driven solutions, and our
        commitment to excellence make us the ideal partner for transforming your
        healthcare operations. Our Asset Lifecycle Management system is your
        gateway to a streamlined, cost-effective, and efficient healthcare
        operation.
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

export default AssetLifestyle

export const Head = () => <SEO title="Asset Lifestyle Management" />
