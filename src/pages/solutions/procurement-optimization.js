import React from "react"

import Layout from "../../components/Layout"
import Hero from "../../components/Hero/Hero"
import { SEO } from "../../components/seo"
import TextBlock from "../../components/TextBlock"

import headerImage from "./../../images/joshua-mayo-MCIm2A6hLXs-unsplash.jpg"
import FeaturesSection from "../../components/FeaturesSection"

const FEATURES = [
  {
    name: "Health Demand Prediction",
    description:
      "By forecasting the health demand in each region and comparing it to the current availability of health services, VIEBEG is providing health care facilities with a valuable tool that identifies the optimal investments in their healthcare infrastructure.",
  },
  {
    name: "De-risking supply",
    description:
      "Advanced pattern mining, pattern recognition and anomaly detection for early warning systems (outbreaks of disease, civil wars or climate events) and reasoning systems for adaptive autonomous real time decisions",
  },
  {
    name: "Contingency plans",
    description:
      "Our fully automated AI-powered procurement system adapts to highly contextual situations. This means that we use reasoning algorithms, not just pattern learning. AI that can reason about the unprecedented.",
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
    <FeaturesSection features={FEATURES} />
  </Layout>
)

export default ProcurementOptimization

export const Head = () => <SEO title="Procurement Optimization" />
