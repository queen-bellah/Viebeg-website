import React, { useState, useEffect } from "react"

import IndexContent from "../components/IndexContent"
import SEO from "../components/seo"
import ContactForm from "../components/ContactForm"
import Header from "../components/Header"
import Footer from "../components/footer"

const IndexPage = () => {
  return (
    <div>
      <Header />
      <div className="pt-28">
        <SEO title="Home" />
        <IndexContent />
        <ContactForm />
        <Footer />
      </div>
    </div>
  )
}

export default IndexPage
