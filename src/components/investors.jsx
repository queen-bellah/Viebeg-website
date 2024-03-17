/* This example requires Tailwind CSS v2.0+ */
import React, { Component } from "react"

import Logo3 from "./../images/investors/angaza.jpeg"
import Logo1 from "./../images/investors/BCV.png"
import Logo12 from "./../images/investors/BRIIA.png"
import Logo7 from "./../images/investors/BeyondCapitalFund.png"
import Logo10 from "./../images/investors/EastAfricaInvestments.png"
import Logo2 from "./../images/investors/GlobalVentures.png"
import Logo6 from "./../images/investors/Innovation for Impact.png"
import Logo4 from "./../images/investors/Norrsken.png"
import JohonsonLogo from "./../images/investors/j-j-impact-ventures-stacked.svg"
import SanofiLogo from "./../images/logos/partners/1200px-Sanofi.svg.png"
import CaptableLogo from "./../images/investors/captable.jpg"
import FoundersLogo from "./../images/investors/foundersfactoryafrica_logo.jpg"
import wahalaLogo from "./../images/investors/Wahala Ventures.jpeg"

const sectionItems = [
  {
    imageUri: Logo1,
    name: "BEYOND CAPITAL VENTURES",
    website: "https://www.beyondcapitalventures.com/about",
  },
  {
    imageUri: Logo2,
    name: "GLOBAL VENTURES",
    website: "https://www.global.vc",
  },
  {
    imageUri: Logo3,
    name: "ANGAZA CAPITAL",
    website: "https://www.angazacapital.com",
  },
  {
    imageUri: Logo4,
    name: "NORRSKEN FOUNDATION",
    website: "https://www.norrsken.vc",
  },
  {
    imageUri: Logo6,
    name: "PANDION INNOVATION FOR IMPACT",
    website: "https://innovationforimpact.de",
  },
  {
    imageUri: Logo7,
    name: "BEYOND CAPITAL FUND",
    website: "https://www.beyondcapitalfund.org",
  },
  {
    imageUri: Logo10,
    name: "EAST AFRICA INVESTMENTS",
    website: "http://www.eastafricainvestments.co.uk",
  },
  {
    imageUri: Logo12,
    name: "BRIIA HEALTHCARE AI",
    website: "https://briia.io",
  },
  {
    imageUri: JohonsonLogo,
    name: "Johnson & Johnson",
    website: "https://impactventures.jnj.com/",
  },
  {
    imageUri: SanofiLogo,
    name: "Sanofi",
    website: "https://www.sanofi.com/en",
  },
  {
    imageUri: wahalaLogo,
    name: "Wahala",
  },
  {
    imageUri: FoundersLogo,
    name: "Founders Factory Africa",
    website: "https://www.foundersfactory.africa/",
  },
]

export default class Example extends Component {
  render() {
    return (
      <div className="bg-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
          <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4 lg:mt-8">
            {sectionItems.map(item => (
              <a
                key={item.name}
                href={item.website}
                className="relative h-32 flex items-center justify-center m-8"
              >
                <img
                  className="flex justify-center"
                  src={item.imageUri}
                  alt={item.name}
                />
                <div className="opacity-0 bg-white hover:opacity-90 duration-300 absolute inset-0 z-10 flex justify-center items-center text-black font-semibold">
                  {item.name}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    )
  }
}
