import React from "react"

import Layout from "../components/Layout"
import { SEO } from "../components/seo"
import Container from "../components/Container"

const NotFoundPage = () => (
  <Layout>
    <Container className="pt-40 pb-20 text-center">
      <h1 className="text-black font-bold text-2xl md:text-3xl tracking-tight pt-12">
        NOT FOUND
      </h1>
      <p>You just hit a route that doesn&#39;t exist... the sadness.</p>
    </Container>
  </Layout>
)

export default NotFoundPage

export const Head = () => <SEO title="Not Found" />
