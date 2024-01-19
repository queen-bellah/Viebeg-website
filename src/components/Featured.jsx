import React from "react"

import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { InstagramEmbed } from "react-social-media-embed"
import { Timeline } from "react-twitter-widgets"

import Container from "./Container"

const Featured = () => {
  return (
    <div>
      <Container className="space-y-12">
        <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl text-center">
          Features Story
        </h2>

        <div className="max-w-3xl mx-auto mt-4">
          <div className="swiper-button-prev"></div>
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={50}
            slidesPerView={1}
            autoHeight={true}
            navigation={{
              enabled: true,
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            pagination={{
              clickable: true,
              enabled: true,
              el: ".swiper-custom-pagination",
            }}
            autoplay={{ delay: 1000, disableOnInteraction: false }}
            scrollbar={{ draggable: true }}
          >
            <SwiperSlide>
              <div>
                <InstagramEmbed url="https://www.instagram.com/viebegmedical/" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="text-center mx-auto">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100063507904892&tabs=timeline&width=800&height=570&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=648767710149458"
                  width="500"
                  height="570"
                  allowFullScreen="true"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                ></iframe>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div>
                <Timeline
                  dataSource={{
                    sourceType: "timeline",
                    screenName: "ViebegM",
                  }}
                  options={{
                    height: "570",
                  }}
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div>
                <iframe
                  src="https://widgets.sociablekit.com/linkedin-page-posts/iframe/243691"
                  width="100%"
                  height="570"
                ></iframe>
              </div>
            </SwiperSlide>
          </Swiper>
          <div className="swiper-button-next"></div>
          <div className="mt-4 swiper-custom-pagination text-center" />
        </div>
      </Container>
    </div>
  )
}

export default Featured
