import React, {useState,  useEffect} from "react"
import {Link} from "gatsby"
import {StaticImage} from "gatsby-plugin-image"

import Layout from "../components/layout"
import Hero from "../components/hero"
import SEO from "../components/seo"
import Landing from "../components/landing"
import Header from "../components/header"
import Footer from "../components/footer";

const IndexPage = () => {
    const [scrollNav, setScrollNav] = useState(false);

    const changeNav =()=>{
      if(window.scrollY >= 50){
        setScrollNav(true);
      }else{
        setScrollNav(false);
      }
    }
    useEffect(() => {
      window.addEventListener('scroll', changeNav);
      return () => {
        window.removeEventListener("scroll", changeNav);
      };
    }, []);

   return <div>
        {/* <Layout> */}
        <div className={`fixed z-50 w-full ${scrollNav ? "bg-white" : ""}`}>
            <Header/>
        </div>
        <div className="p-4 pt-10 md:p-20">
            <SEO title="Home"/>
            <Hero/>
            <Landing/>
        </div>
        <Footer/>

        {/* </Layout> */}
    </div>
}

export default IndexPage
