import React from "react"

import Container from "../../components/Container"
import Layout from "../../components/Layout"
import Hero from "../../components/Hero/Hero"
import { SEO } from "../../components/seo"
import BgImageTextBlock from "../../components/BgImageTextBlock"
import FeaturesSection from "../../components/FeaturesSection"
import Button from "../../components/Button"

import headerImage from "./../../images/people-data.jpg"
import Optimizing from "./../../images/francisco-venancio-M4Xloxsg0Gw-unsplash.jpg"
import laptopImage from "./../../images/man-on-laptop.jpg"

const DATADRIVEN = [
  {
    name: "Strategic Investments Informed by Data",
    description:
      "Forward Afya's disease burden forecasting does more than guide procurement. It underpins our financing decisions. By demonstrating the projected patient volume and revenue potential of each equipment investment, we enable healthcare providers to access financing based on evidence, not collateral alone. Our partnership with Bank of Kigali uses HDSM outputs to improve lending decisions for facilities across Rwanda.",
  },
  {
    name: "Profitability Projection and Credit Scoring",
    description:
      "Our profitability model estimates the expected revenue, costs and ROI of each equipment investment based on local disease burden data. This allows clinics and NGOs to make financially sustainable procurement decisions and gives financing partners the confidence to lend to facilities that were previously considered too high-risk.",
  },
]

const OPTIONS = [
  {
    name: "Equipment Financing",
    description:
      "Acquire state-of-the-art medical equipment without the upfront financial burden. VIEBEG Finance, along with our financing partners (international and local banks, investors, organizations etc.), offers flexible equipment financing solutions tailored to the unique needs of healthcare providers.",
  },
  {
    name: "Buy Now, Pay Later (BNPL)",
    description:
      "Experience convenience and flexibility with our Buy Now, Pay Later (BNPL) options. Access the equipment or consumables you need today and spread payments over time, ensuring seamless integration with your operational budget.",
  },
]

const BESTPRICES = [
  {
    name: "Strategic Procurement",
    description:
      "Benefit from best prices through the aggregation of demand from our extensive network of 1000+ healthcare providers. VIEBEG's strategic procurement approach ensures cost-effective solutions for hospitals and clinics.",
  },
  {
    name: "Access to Innovative Financing",
    description:
      "Our financing solutions extend beyond traditional models. Collaborate with VIEBEG Finance and our financing partners to leverage innovative financing options, ensuring that cost-effective medical equipment is within reach.",
  },
]

const FinancingSolutions = () => (
  <Layout>
    <Hero
      imgUrl={headerImage}
      title="Financing Solutions"
      description="VIEBEG combines AI-powered demand forecasting with flexible financing,  helping healthcare providers access the equipment they need without upfront capital barriers, backed by data-driven credit assessment."
      containerWidth="xl"
    />
    <Container>
      <h2 className="text-black font-bold text-2xl md:text-3xl tracking-tight text-center pt-12">
        Data-Driven Financing Excellence
      </h2>
    </Container>

    <FeaturesSection features={DATADRIVEN} row={false} />

    <img src={laptopImage} className="mx-auto" />

    <Container>
      <h2 className="md:text-center text-2xl font-medium text-midnight-blue pt-16 md:text-3xl">
        Innovative Financing Options
      </h2>
    </Container>

    <FeaturesSection features={OPTIONS} row={false} />

    <Container>
      <h2 className="md:text-center text-2xl font-medium text-midnight-blue md:text-3xl">
        Access to Best Prices
      </h2>
    </Container>

    <FeaturesSection features={BESTPRICES} row={false} />

    <BgImageTextBlock imageSrc={Optimizing}>
      <h2 className="text-2xl md:text-3xl font-bold">
        Join Us in Shaping the Future of Healthcare Financing
      </h2>
      <p>
        At VIEBEG, we believe every healthcare facility,
        regardless of financial position, should be able
        to access the equipment its patients need. 
        Our combination of Forward Afya demand intelligence,
        flexible BNPL financing and Bank of Kigali partnership makes that possible.
        Partner with us to unlock the infrastructure your community deserves.
      </p>
      <p>
        Partner with us and embark on a journey where data-driven excellence
        meets transformative healthcare financing.
      </p>
      <Button theme="secondary" href="/contact">
        Contact Us
      </Button>
    </BgImageTextBlock>
  </Layout>
)

export default FinancingSolutions

export const Head = () => <SEO title="Financing Solutions" />
