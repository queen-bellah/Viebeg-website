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
import Featured from "../../components/Featured"

const Media = () => (
  <Layout>
    <div className="bg-gray-50 py-16 md:pt-24">
      <Container>
        <div className="relative overflow-hidden">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Profil}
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
                    Convincing African hospitals to put procurement and
                    inventory in the hands of Silicon Valley guys was hard work.
                    The fact that VIEBEG's software is now in use in 230
                    hospitals in Rwanda, Burundi and Congo is largely thanks to
                    Reiter's African partner Musyoka. He knows the practice and
                    is trusted to solve problems, says Reiter. In the pandemic,
                    even skeptics suddenly realized the benefits of fully
                    automated purchasing and transparent procurement conditions.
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

        <div className="relative overflow-hidden bg-gray-50 py-8">
          <div className="relative">
            <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 items-center">
              <div className="relative lg:row-start-1 lg:col-start-2">
                <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
                  <figure>
                    <div className="py-4">
                      <img
                        className="rounded-lg shadow-lg object-center"
                        src={Brands}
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
                      Podcast: BrandsTalk
                    </h3>
                    <p className="mt-2 text-lg">
                      By&nbsp;
                      <span className="text-midnight-blue-400 font-semibold tracking-wide">
                        Brigitte Bojkowszky
                      </span>
                    </p>
                  </div>
                  <p className="text-lg text-gray-500 mt-4">
                    In this BrandsTalk podcast episode, Tobias offers insights
                    in how VIEBEG Technologies uses AI to master the challenges
                    in supplying hospitals on the African continent with the
                    necessary medical equipment they need to help patients. He
                    explains VIEBEG’s motivation of being a purpose-driven brand
                    and how their business model works as a for-profit company.
                    He also exemplifies how VIEBEG’s ambitions create a
                    purpose-driven impact to make a difference for the people in
                    the African regions of their operations.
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
