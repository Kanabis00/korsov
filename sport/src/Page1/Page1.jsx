import classes from './Page1.module.scss'
import Header from "../Header/Header.jsx";
import {Photo} from "../assets/Fhoto.js";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Pagination } from 'swiper/modules';
import Props1  from "../assets/Props.jsx";


export default function Page1() {
  return (
    <>
        <main>
            <div className={classes.main}>
                <section className={classes.section1}>
                    <div className={classes.cont}>
                        <p>BE BETTER THAN YESTERDAY!</p>
                        <p>Empowering young men and women to become the best versions of themselves
                            Basketball for all ages in Vaughan, Maple, Thornhill and Richmond Hill</p>
                        <div className={classes.but}>
                            <button>Sign Up Now <img src={Photo.ButtonArrow} alt=""/></button>
                            <button>Contact Us</button>
                        </div>
                    </div>
                    <img className={classes.imgMainCont} src={Photo.Betline} alt=""/>
                </section>
            </div>
            <div className={classes.main2}>
                <section className={classes.section2}>
                    <div className={classes.top}>
                        <p>Caption</p>
                        <p>Our Programs</p>
                    </div>
                    <div className={classes.bot}>
                        <div className={classes.sleft}>
                            <img src={Photo.Photos2} alt=""/>
                            <div className={classes.main2Cards}>
                                <p>Ages 4 - 13</p>
                                <p>2023 GTA Mavericks Summer Camps</p>
                                <p>GTA Mavericks Basketball Association is passionately dedicated to inspiring and empowering players and athletes, both male and female.</p>
                                <button>More Info <img src={Photo.ButtonArrow} alt=""/></button>
                            </div>
                        </div>
                        <div className={classes.right}>
                            <img src={Photo.Photoss2} alt=""/>
                            <div className={classes.main2Cards}>
                                <p>Ages 13 - 13</p>
                                <p>Mavericks Elite Summer Training Camp 2023</p>
                                <p>Seize the chance to unlock your full potential with the Mavericks Elite Basketball Academy, and witness as a passion ignites a life-changing journey!</p>
                                <button>More Info <img src={Photo.ButtonArrow} alt=""/></button>
                            </div>
                        </div>
                    </div>
                    <img src={Photo.Betline2} alt=""/>
                </section>

            </div>
            <div className={classes.main3}>
                <section className={classes.section3}>
                    <div className={classes.top}>
                        <p>Caption</p>
                        <p>Our Programs</p>
                    </div>
                    <div className={classes.cont}>
                        <div className={classes.s3left}>
                            <div>
                                <img src={Photo.S31} alt=""/>
                                <p>GET SKILLED</p>
                                <p>With our high-level coaches and exceptional drills, we take skill development seriously. We transform kids into athletes who are ready to play at an elite level.</p>
                            </div>
                            <div>
                                <img src={Photo.S32} alt=""/>
                                <p>BE MENTALLY STRONG</p>
                                <p>Basketball requires more than just athleticism and talent; it requires a strong and healthy mind. Our coaches act as mentors, provide life advice, and help young minds prosper as they grow.</p>
                            </div>
                            <div>
                                <img src={Photo.S33} alt=""/>
                                <p>STAY HEALTHY</p>
                                <p>We stress a healthy lifestyle on and off the court! Through the game itself, conditioning, and healthy lifestyle advice from our coaches, our athletes stay in good shape year-round.</p>
                            </div>
                            <div>
                                <img src={Photo.S34} alt=""/>
                                <p>STAY ORGANIZED</p>
                                <p>We stress proper time management here at the Mavericks. School is top priority! If basketball ever starts to worsen your school grades, we will not let you play.</p>
                            </div>
                            <div>
                                <img src={Photo.S35} alt=""/>
                                <p>BE A TEAM PLAYER</p>
                                <p>On the court and in life, you must be able to help and rely on others. Our athletes learn the importance of teamwork through basketball and create meaningful connections with all their teammates.</p>
                            </div>
                            <div>
                                <img src={Photo.S36} alt=""/>
                                <p>GET COMPETITIVE</p>
                                <p>We create an age-appropriate competitive environment so that all athletes have a chance to play. This allows for everyone to test their newfound skills and improve their playing style.</p>
                            </div>
                        </div>
                        <div className={classes.s3right}>
                            <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
                                <SwiperSlide><img src={Photo.Slider1} alt=""/></SwiperSlide>
                                <SwiperSlide><img src={Photo.Slider1} alt=""/></SwiperSlide>
                                <SwiperSlide><img src={Photo.Slider1} alt=""/></SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                    <img src={Photo.Betline3} alt=""/>
                </section>
            </div>
            <div className={classes.main4}>
                <section className={classes.section4}>
                    <Swiper className="mySwiper"
                            modules={[Navigation]}
                            spaceBetween={20}
                            slidesPerView={2}
                            navigation={true}
                            loop = {true}>

                        <SwiperSlide><Props1 /></SwiperSlide>
                        <SwiperSlide><Props1 /></SwiperSlide>
                        <SwiperSlide><Props1 /></SwiperSlide>
                        <SwiperSlide><Props1 /></SwiperSlide>
                    </Swiper>
                </section>
                <img className={classes.img4} src={Photo.Betline4} alt=""/>
            </div>
            <div className={classes.main5}>
                <div className={classes.section5}>
                    <div className={classes.left}>
                        <p>Caption</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Bibendum amet at molestie mattis.</p>
                        <p>Rhoncus morbi et augue nec, in id ullamcorper at sit. Condimentum sit nunc in eros scelerisque sed. Commodo in viverra nunc, ullamcorper ut. Non, amet, aliquet scelerisque nullam sagittis, pulvinar. Fermentum scelerisque sit consectetur hac mi. Mollis leo eleifend ultricies purus iaculis.</p>
                        <div className={classes.bot}>
                            <button>Primary Action</button>
                            <button>Secondary Action</button>
                        </div>
                    </div>
                    <div className={classes.right}>
                        <img src={Photo.S5} alt=""/>
                    </div>
                </div>
                <img className={classes.img5} src={Photo.Betline5} alt=""/>
            </div>
            <div className={classes.main6}>
                <div className={classes.section5}>
                    <div className={classes.right}>
                        <img src={Photo.S6} alt=""/>
                    </div>
                    <div className={classes.left}>
                        <p>Caption</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Bibendum amet at molestie mattis.</p>
                        <p>Rhoncus morbi et augue nec, in id ullamcorper at sit. Condimentum sit nunc in eros scelerisque sed. Commodo in viverra nunc, ullamcorper ut. Non, amet, aliquet scelerisque nullam sagittis, pulvinar. Fermentum scelerisque sit consectetur hac mi. Mollis leo eleifend ultricies purus iaculis.</p>
                        <div className={classes.bot}>
                            <button>Primary Action</button>
                            <button>Secondary Action</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className={classes.main7}>
                <div className={classes.section7}>
                    <div className={classes.cont7}>
                        <div className={classes.p7}>
                            <p>Contact Me</p>
                            <p>Bibendum amet at molestie mattis.</p>
                        </div>
                        <div className={classes.input}>
                            <p>Label Name</p>
                            <input type="text" placeholder="placeholder" />
                        </div>
                        <div className={classes.input}>
                            <p>Label Name</p>
                            <input type="text" placeholder="placeholder" />
                        </div>
                        <div className={classes.input}>
                            <p>Label Name</p>
                            <input type="text" placeholder="placeholder" />
                        </div>
                        <div className={classes.input}>
                            <p>Label Name</p>
                            <input type="text" placeholder="placeholder" />
                        </div>
                        <button>Send Message</button>
                    </div>
                </div>
            </div>
        </main>

    </>
  )
}

