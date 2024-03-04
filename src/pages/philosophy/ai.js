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
      "Viebeg offers a data-driven B2B procurement platform, VieProcure, which optimizes and de-risks the procurement of medical equipment and supplies. Our Health Demand Simulation Model (HDSM) assesses healthcare needs based on demographic and public health data, enabling informed decision-making. We provide a comprehensive range of medical products online, facilitating transparent and efficient procurement processes.",
  },
  {
    name: "Distinctive Unique Factors",
    description:
      "Unlike traditional suppliers, our platform connects healthcare providers directly to suppliers and manufacturers, streamlining procurement and reducing inefficiencies. The integration of AI-driven predictive analytics sets us apart, allowing us to forecast profitability and credit scores, enabling informed lending decisions for equipment financing.",
  },
  {
    name: "Impact and Benefits",
    description:
      "Viebeg's solutions enhance accessibility, affordability, and quality of healthcare. By offering lower prices, financing options, and better inventory management, we empower healthcare facilities to reach more patients with improved services, ultimately reducing disease burdens and increasing profitability.",
  },
  {
    name: "Current Scale",
    description:
      "Over the past two years, Viebeg has served over 1000 healthcare providers across Rwanda, Kenya, and the Democratic Republic of Congo, impacting an estimated 2 million individuals. Our HDSM covers 3500+ health facilities, aiding targeted infrastructure improvements and informed lending decisions.",
  },
]

const AI = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Artificial Intelligence"
      description="We are building AI that puts an end to preventable deaths in Africa"
      containerWidth="xl"
    />

    <TextBlock text="Every year, millions of lives in Africa are lost due to easily treatable diseases, aggravated by inadequate medical care availability. At Viebeg Medical, we address the multi-dimensional health challenges faced in our target markets. We provide innovative solutions that leverage artificial intelligence (AI) to revolutionize healthcare procurement, accessibility, and quality." />

    <FeaturesSection features={FEATURES} />

    <BgImageTextBlock imageSrc={Optimizing}>
      <h2 className="text-2xl md:text-3xl font-bold">
        Join Us in Shaping the Future of Healthcare AI
      </h2>
      <p>
        At VIEBEG MEDICAL, we build AI to anticipate shocks of all kinds, from
        supply shocks to climate events, to civil unrest, to ultimately deliver
        live-saving health products in challenging environments, just in time.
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
