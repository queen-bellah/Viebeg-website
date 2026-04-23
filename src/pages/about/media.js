import React from "react"
import ReactPlayer from "react-player/youtube"

import Container from "../../components/Container"
import Layout from "./../../components/Layout"
import { SEO } from "./../../components/seo"

import Brands from "./../../images/media/Brands.png"
import Verbaccino from "./../../images/media/verbacino.png"
import Podcast1 from "./../../images/media/Podcast1.jpeg"
import Podcast2 from "./../../images/media/Podcast2.png"
import Profil from "./../../images/media/Profil.png"
import Image from "./../../images/media/image.png"
import Image1 from "./../../images/media/image1.png"
import Image2 from "./../../images/media/image2.png"
import Image3 from "./../../images/media/image3.png"
import Featured from "../../components/Featured"

const Media = () => (
  <Layout>
    <div className="bg-gray-50 py-16 md:pt-24">
      <Container>

      <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative lg:row-start-1 lg:col-start-2">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Image}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h4 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                    FEATURED: Bank of Kigali, VIEBEG partner to finance access to medical equipment
                    </h4>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        The New Times
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                  "By leveraging VIEBEG’s advanced technology and expertise, we can provide vital
                  financial solutions that directly address the needs of our healthcare providers.” 
                  Diane Karusisi, Bank of Kigali Plc CEO
                  VIEBEG uses data from the Ministry of Health Rwanda and Rwanda Biomedical Center
                  to identify the demand for critical equipment and pharmaceuticals in Rwanda, especially
                  areas where there are so many patients and a shortage of diagnostic equipment.
                  This financing partnership seeks to ensure that preventable deaths due to lack of medical
                  equipment and facilities are avoided — Alex Rosen, Viebeg CEO
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Image2}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-2">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h4 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                    Hello people!! We're back with another episode of Startups & F*Ups!
                    </h4>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Norrsken
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                  For this episode, Arnold Kwizera, Ecosystem Manager at Norrsken
                  East Africa and Tobias Reiter, co-founder of @viebeg_medical ,
                  dive into how VIEBEG has grown from its $3.5 million pre-seed round in 2021 to today.
                  VIEBEG has raised funding twice, once in 2021 when the money was "flowing freely"
                  and one in 2024 when money was scarce. Despite this, Reiter believes that it is not
                  impossible to raise money in Africa. He already closed $3.1 million in the latest round,
                  but it took longer than initially expected.
                  Tune in for a fun but serious conversation about being a health-tech
                  entrepreneur, expanding to other countries, hiring more people, and investing time into the company.
                  Give the full conversation a listen
                  Use the below link. Tune in.

                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative lg:row-start-1 lg:col-start-2">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Image1}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                    VIEBEG is revolutionizing medical equipment procurement with AI! 
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Portofolio News
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                  The innovative 'VieProcure' platform aims to transform 
                  the healthcare industry by offering free, data-driven solutions
                  for hospitals, clinics, pharmacies, and more. With their
                  AI-powered B2B platform, they're simplifying and optimizing
                  the procurement process for medical equipment and supplies. 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Image3}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-2">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                    "The purpose of life is a life full of purpose.".
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                      The Grinders Table Podcast
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                  Every minute, five people die in developing countries due to a lack of basic medical supplies. When Tobias discovered this reality, he didn't just sympathize - he built a solution.

On our premier episode of The Grinders Table Podcast in 2025, Tobias shares:
- How Viebeg uses AI and data to revolutionize healthcare supply chains
- Why local talent is crucial for scaling across African markets
- The delicate balance of impact and profitability in healthcare
- His journey from European tech to African healthcare

Most surprising insight? Sometimes the biggest challenge isn't technology or infrastructure - it's data quality.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* <div className="relative overflow-hidden">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4 px-8">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Profil}
                        alt="Whitney leaning against a railing on a downtown street"
                        style={{ height: '500px', width: '300px' }}

                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-2">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      Improving healthcare in Africa
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Profil Magazine
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    We are very honoured to be featured in Austria‘s leading
                    news magazine Profil. The COVID-19 crisis turned out to be
                    both luck and misfortune for the young company founders.
                    Convincing African hospitals to entrust procurement and
                    inventory management to a team based in Silicon Valley was no easy task.
                    Yet today, VIEBEG's software is in use in 230
                    hospitals across Rwanda, Burundi and Congo.This success owes much to
                    Tobias Reiter,whose deep understanding of the local landscape and trusted
                    problem-solving skills have been key to building strong relationships.
                    During pandemic,even the most skeptical hospital administrators recognized the
                    clear advantages of fully automated purchasing and transparent procurement processes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> */}

<div className="relative overflow-hidden">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-1">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      Improving healthcare in Africa
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Profil Magazine
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    We are very honoured to be featured in Austria‘s leading
                    news magazine Profil. The COVID-19 crisis turned out to be
                    both luck and misfortune for the young company founders.
                    Convincing African hospitals to entrust procurement and
                    inventory management to a team based in Silicon Valley was no easy task.
                    Yet today, VIEBEG's software is in use in 230
                    hospitals across Rwanda, Burundi and Congo. This success owes much to
                    Tobias Reiter, whose deep understanding of the local landscape and trusted
                    problem-solving skills have been key to building strong relationships.
                    During pandemic, even the most skeptical hospital administrators recognized the
                    clear advantages of fully automated purchasing and transparent procurement processes.
                  </p>
                </div>
              </div>
              <div className="relative lg:col-start-2">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4 px-8">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Profil}
                        alt="Whitney leaning against a railing on a downtown street"
                        style={{ height: '500px', width: '300px' }}
                      />
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        {/* <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative lg:row-start-1 lg:col-start-2">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <ReactPlayer
                        width="100%"
                        url="https://www.youtube.com/watch?v=-Zk0jZZmz3Yhttps://youtu.be/-Zk0jZZmz3Y"
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      RTV: COVID-19
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Rwanda TV
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    We are delighted to have been given the opportunity to help
                    the Rwandan population to better understand how to use
                    Personal Protective Equipment, which is absolutely crucial
                    during the COVID-19 crisis. Watch our Chief Commercial
                    Officer Alex Musyoka demonstrate PPE live on RTV, Rwanda's
                    biggest TV station.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Podcast2}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-2">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      Podcast: Gritty Frontlines
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Erin and Marco
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    The Gritty Frontlines podcast is to show the behind the
                    scenes on building a startup and what it takes to embark on
                    one. Listen to how VIEBEG has become the first digital
                    pharmaceutical distributor in Africa, mostly thanks to its
                    globally dispersed team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        

     

       

        {/* <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <ReactPlayer
                        width="100%"
                        url="https://www.youtube.com/watch?v=-Zk0jZZmz3Y"
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-2">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      Isibo TV: Business
                    </h3>
                    <p className="mt-2 text-lg">
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        How VIEBEG transforms Africa
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    Learn more about how VIEBEG transforms the way medical
                    products are bought and sold, advancing the 4th industrial
                    revolution in the developing world.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative lg:row-start-1 lg:col-start-2">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Podcast1}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>


              <div className="mt-8 lg:mt-0">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      Podcast: Founder2CEO
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Todd Uterstaedt
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    Our Co-Founder and CEO Tobias Reiter talking about different
                    corporate cultures around the world and how we have chosen
                    to embrace both the Silicon Valley and the East African
                    culture (Ubuntu: I am because we are) at VIEBEG. So far, we
                    have been serving more than 230 hospitals and health centers
                    with thousands of products in Rwanda, DR Congo and Burundi
                    through our innovative, state-of-the-art procurement
                    software that enables hospitals to stock only what is needed
                    and use our AI-predictions that forecast when and how many
                    products will be needed at any given time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Verbaccino}
                        alt="Whitney leaning against a railing on a downtown street"
                        width={1184}
                        height={1376}
                      />
                    </div>
                  </figure>
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:row-start-1 lg:col-start-2">
                <div className="text-base max-w-prose mx-auto lg:max-w-none">
                  <div>
                    <h3 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl">
                      Podcast: The World Marketer
                    </h3>
                    <p className="mt-2 text-lg">
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Verbaccino
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    Tobias Reiter is the Co-Founder and CEO at VIEBEG
                    Technologies, a Silicon-Valley based Health Tech company
                    that expands people’s access to affordable health care
                    through the power of data. Launched in 2018, the company
                    mainly operates in Central and East Africa, and offers
                    high-quality medical and dental supplies as well as
                    equipment through its comprehensive online marketplace and
                    procurement software.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Featured />
      </Container>
    </div>
  </Layout>
)

export default Media

export const Head = () => <SEO title="Media" />