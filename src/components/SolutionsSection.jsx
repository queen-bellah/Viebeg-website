import React from "react"

import sol from "./../images/sol.png"
import assetLifestyleManagementImage from "./../images/asset_lifestyle_management.png"
import marketplaceMockupImage from "./../images/marketplace_mockup.png"
import procurementImage from "./../images/procurement_optimization.png"

import ContentBlock from "./ContentBlock"

const solutionData = {
  title: "Marketplace",
  image: { src: marketplaceMockupImage, style: { objectFit: "contain" } },
  children: (
    <>
      <p>
        Market access: Our manufacturers and suppliers can directly sell to our
        huge network of hospitals, clinics, pharmacies, doctors and healthcare
        providers in Kenya, Rwanda, Burundi and DRC.
      </p>
      <p>
        Time-saving: One-stop-shop for medical supplies (no need to procure from
        many different suppliers anymore)
      </p>
    </>
  ),
  link: {
    href: "https://client.vieprocure.com/",
    children: "Explore Our Solution",
  },
}

const solutionData1 = {
  image: { src: procurementImage, style: { objectPosition: "left" } },
  title: "Procurement Optimization",
  children: (
    <>
      <p>
        Procurement optimization: The right medical products and equipment are
        always available at the health facility based on our data-driven
        procurement platform
      </p>
      <p>
        Product optimization: We Increase quality and affordability of medical
        products (we aggregate the demand for our clinics)
      </p>
    </>
  ),
  link: { children: "Learn More", to: "/solutions/procurement-optimization" },
}

const solutionData2 = {
  image: {
    src: assetLifestyleManagementImage,
    style: { objectFit: "contain" },
  },
  title: "Asset Lifecycle Management",
  children: (
    <>
      <p>
        Oversees the complete healthcare asset management lifecycle using an
        advanced automated system. Ensure smooth, cost-effective, and efficient
        operations by monitoring, measuring, and managing all capital assets
        within your facility.
      </p>
      <p>
        Encompassing ad-hoc maintenance, breakdown maintenance, preventive
        maintenance, installation, calibration, and operational training.
      </p>
    </>
  ),
  link: { children: "Read More", to: "/solutions/asset-lifestyle-management" },
}

const solutionData3 = {
  image: { src: sol },
  title: "Financing Solutions",
  children: (
    <>
      <p>
        By forecasting the health demand in each region and comparing it to the
        current availability of health services, VIEBEG is providing health care
        facilities with a valuable tool that identifies the optimal investments
        in their healthcare infrastructure.
      </p>
      <p>
        Hospitals and clinics have access to best prices thanks to the
        aggregation of demand from our 850+ healthcare providers and to
        innovative financing options (equipment financing and BNPL) from VIEBEG
        Finance and from our financing partners (banks, debt investors,
        fintechs) through our credit scoring algorithm.
      </p>
    </>
  ),
  link: { children: "Read more", to: "/solutions/financing-solutions" },
}

const SolutionsSection = () => (
  <section>
    <h2 className="text-black font-bold text-2xl md:text-3xl tracking-tight text-center md:text-4xl">
      Our Solutions
    </h2>
    <ContentBlock {...solutionData} />
    <ContentBlock {...solutionData1} reverse />
    <ContentBlock {...solutionData2} />
    <ContentBlock {...solutionData3} reverse />
  </section>
)

export default SolutionsSection
