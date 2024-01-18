import React from "react"
import KFH from "./../images/feature/feature1.png"
import Jubilee from "./../images/ftr1.png"
import Legacy from "./../images/ftr2.png"
import ftr3 from "./../images/ftr3.png"
import partners from "../images/partners"
import Slider from "react-slick"
import "./features.css"
// import Swiper core and required modules
import {Navigation, Pagination, Scrollbar, A11y} from 'swiper/modules';
import {Swiper, SwiperSlide} from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import {
    FacebookEmbed,
    InstagramEmbed,
    LinkedInEmbed,
    TwitterEmbed,
} from "react-social-media-embed"
import {Timeline, Tweet} from "react-twitter-widgets"
import {
    TwitterTimelineEmbed,
    TwitterShareButton,
    TwitterFollowButton,
    TwitterHashtagButton,
    TwitterMentionButton,
    TwitterTweetEmbed,
    TwitterMomentShare,
    TwitterDMButton,
    TwitterVideoEmbed,
    TwitterOnAirButton,
} from "react-twitter-embed"

const partnerLogos = [partners.partner1, partners.partner2, partners.partner3]
const Features = () => {
    const features = [
        {
            logo: ftr3,
            title: "mproving healthcare in Africa",
            by: "By Profil Magazine",
            location: "King Faisal Hospital, Rwanda",
            description: `We are very honoured to be featured in Austria‘s leading news magazine
          Profil. The COVID-19 crisis turned out to be both luck and misfortune for the
          young company founders. Convincing African hospitals to put procurement
          and inventory in the hands of Silicon Valley guys was hard work. The fact that
          VIEBEG's software is now in use in 230 hospitals in Rwanda, Burundi and
          Congo is largely thanks to Reiter's African partner Musyoka. He knows the
          practice and is trusted to solve problems, says Reiter. In the pandemic, even`,
        },
        {
            logo: Legacy,
            title: "Podcast: Founder2CEO",
            by: "By Todd Uterstaedt",
            location: "Legacy Clinics, Rwanda",
            description: `Our Co-Founder and CEO Tobias Reiter talking about different corporate cultures around the
          world and how we have chosen to embrace both the Silicon Valley and the East African
          culture (Ubuntu: I am because we are) at VIEBEG. So far, we have been serving more than
          230 hospitals and health centers with thousands of products in Rwanda, DR Congo and
          Burundi through our innovative, state-of-the-art procurement software that enables
          hospitals to stock only what is needed and use our AI-predictions that forecast when and
          how many products will be needed at any given ti
          `,
        },
        {
            logo: Jubilee,
            title: "Podcast: The World Marketer",
            by: "Verbaccino",
            location: "Jubilee Dental Clinic, Rwanda",
            description: `Tobias Reiter is the Co-Founder and CEO at VIEBEG Technologies, a Silicon-Valley based
          Health Tech company that expands people’s access to affordable health care through the
          power of data. Launched in 2018, the company mainly operates in Central and East Africa,
          and offers high-quality medical and dental supplies as well as equipment through its
          comprehensive online marketplace and procurement software.
          `,
        },
    ]
    return (
        <div>
            <div className="cards">
                <div>
                    <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl text-center">
                        Features Story
                    </h2>
                </div>

                <div className="w-full max-w-3xl mx-auto mt-4">
                    <div className={'flex flex-row swiper-container'}>
                        <div className="swiper-button-prev"></div>
                        <Swiper
                            // install Swiper modules
                            modules={[Navigation, Pagination, Scrollbar, A11y]}
                            spaceBetween={50}
                            slidesPerView={1}
                            autoHeight={true}
                            navigation={{
                                enabled: true,
                                nextEl: ".swiper-button-next",
                                prevEl: ".swiper-button-prev",
                            }}
                            pagination={{clickable: true, enabled: true, el: ".swiper-custom-pagination"}}
                            autoplay={{delay: 1000, disableOnInteraction: false}}
                            scrollbar={{draggable: true}}
                        >
                            <SwiperSlide>
                                <div>
                                    <InstagramEmbed url="https://www.instagram.com/viebegmedical/"/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div style={{display: "flex", justifyContent: "center", alignContent: 'center'}}
                                     className={'text-center mx-auto'}>
                                    {/*<FacebookEmbed*/}
                                    {/*    url="https://www.facebook.com/permalink.php?story_fbid=pfbid02wMJ54XNpuT3GxRpn6xvD4tZcauNjFsU5Bwqe4fniKGyYqfw7eFpDs79vUXrVkMgGl&id=100063507904892"/>*/}
                                    <iframe
                                        src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100063507904892&tabs=timeline&width=800&height=570&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=648767710149458"
                                        width="500" height="570" scrolling="no"
                                        frameBorder="0" allowFullScreen="true"
                                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className={'h-[570]'}>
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
                                    <iframe src='https://widgets.sociablekit.com/linkedin-page-posts/iframe/243691'
                                            frameBorder='0'
                                            width='100%' height='570'></iframe>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                        <div className="swiper-button-next"></div>
                    </div>
                    <div className="mt-4 swiper-custom-pagination text-center"/>
                </div>

                {/*    <div className="w-full max-w-lg mx-auto mt-4">*/}
                {/*        <Slider*/}
                {/*            dots={true}*/}
                {/*            infinite={true}*/}
                {/*            autoplay={true}*/}
                {/*            autoplaySpeed={4000}*/}
                {/*            adaptiveHeight={true}*/}
                {/*            speed={500}*/}
                {/*            slidesToShow={1}*/}
                {/*            slidesToScroll={1}*/}
                {/*        >*/}
                {/*            <div>*/}
                {/*                <InstagramEmbed url="https://www.instagram.com/viebegmedical/"/>*/}
                {/*            </div>*/}
                {/*            <div style={{display: "flex", justifyContent: "center"}}>*/}
                {/*                <FacebookEmbed*/}
                {/*                    url="https://www.facebook.com/permalink.php?story_fbid=pfbid02wMJ54XNpuT3GxRpn6xvD4tZcauNjFsU5Bwqe4fniKGyYqfw7eFpDs79vUXrVkMgGl&id=100063507904892"/>*/}
                {/*                /!*<iframe*!/*/}
                {/*                /!*    src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100063507904892&tabs=timeline&width=340&height=570&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=648767710149458"*!/*/}
                {/*                /!*    height={570}*!/*/}
                {/*                /!*    width="400"*!/*/}
                {/*                /!*    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>*!/*/}
                {/*            </div>*/}
                {/*            <div>*/}
                {/*                <Timeline*/}
                {/*                    dataSource={{*/}
                {/*                        sourceType: "timeline",*/}
                {/*                        screenName: "ViebegM",*/}
                {/*                    }}*/}
                {/*                    options={{*/}
                {/*                        height: "570",*/}
                {/*                    }}*/}
                {/*                />*/}
                {/*            </div>*/}
                {/*            <div>*/}
                {/*                <iframe src='https://widgets.sociablekit.com/linkedin-page-posts/iframe/243691'*/}
                {/*                        frameBorder='0'*/}
                {/*                        width='100%' height='570'></iframe>*/}
                {/*            </div>*/}
                {/*            /!* <div style={{ display: "flex", justifyContent: "center" }}>*/}
                {/*  <iframe*/}
                {/*    src="https://www.linkedin.com/embed/feed/update/urn:li:share:6898694772484112384"*/}
                {/*    height="570"*/}
                {/*    frameborder="0"*/}
                {/*    allowfullscreen=""*/}
                {/*    title="Embedded post"*/}
                {/*  ></iframe>*/}
                {/*</div> *!/*/}
                {/*            /!* {buildFeatureCards(features)} *!/*/}
                {/*        </Slider>*/}
                {/*    </div>*/}

                {/* <section className="flex  flex-col items-center">
          <div className="testimonials">{buildFeatureCards(features)}</div>
        </section> */}

                <section className="flex  flex-col items-center">
                    <h2 className="mt-24 mb-8 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Our valued customers
                    </h2>

                    <div className="w-full max-w-3xl mx-auto">
                        <Slider
                            dots={false}
                            infinite={true}
                            autoplay={true}
                            rows={1}
                            autoplaySpeed={1500}
                            speed={1500}
                            cssEase="linear"
                            slidesToShow={2}
                            slidesToScroll={1}
                            centerPadding="60px"
                        >
                            {partnerLogos.map(item => (
                                <img
                                    src={item}
                                    alt=""
                                    className="m-5 w-12 h-12 object-contain"
                                />
                            ))}
                        </Slider>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Features

function buildFeatureCards(features) {
    return features.map(item => {
        return (
            <div
                key={item.location}
                className="bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700"
            >
                <a href="#">
                    <img
                        className="rounded-t-lg object-fill h-50 w-96  featue_img"
                        src={item.logo}
                        alt="item.logo"
                    />
                </a>
                <div className="p-5 pt-8">
                    <p>{item.title}</p>
                    <p className="text-gray-400 pt-2">{item.by}</p>
                </div>
                <div className="p-2 pt-4">
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        {item.description}
                    </p>
                    <button
                        type="button"
                        class="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                        View more
                    </button>
                </div>
            </div>
        )
    })
}
