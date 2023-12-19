import React from "react"
import {Link} from "gatsby"
import {StaticImage} from "gatsby-plugin-image"

import Layout from "../components/layout"
import Hero from "../components/hero"
import SEO from "../components/seo"
import Landing from "../components/landing"
import Header from "../components/header"
import Footer from "../components/footer";

const IndexPage = () => (
    <div>
        {/* <Layout> */}
        <div className="fixed z-50 w-full bg-white">
            <Header/>
        </div>
        <div className="p-20">
            <SEO title="Home"/>
            <Hero/>
            <Landing/>
        </div>
        <Footer/>

        {/* </Layout> */}
    </div>
)

export default IndexPage
