import React from "react"

import Layout from "../components/Layout"
import { SEO } from "../components/seo"
import ContactForm from "../components/ContactForm"

const Contact = () => (
  <Layout>
    <div className="bg-gray-100 pb-20 pt-28 ms:pb-28 md:pt-40">
      <ContactForm />
    </div>
  </Layout>
)

export default Contact

export const Head = () => <SEO title="Contact" />
