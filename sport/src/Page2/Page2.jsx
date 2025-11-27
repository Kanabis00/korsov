import classes from "../Page2/Page2.module.scss";
import {Link} from "react-router-dom";
import {Photo} from "../assets/Fhoto.js"
import Header from "../Header/Header.jsx";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation} from "swiper/modules";
import Props1, {Props2} from "../assets/Props.jsx";

export default function Page2() {
    return (
        <>
            <main>
                <section className={classes.section1}>
                    {/*<Header/>*/}
                    <div className={classes.cont}>
                        <p>WHO WE ARE</p>
                        <p>Here, we believe that basketball is more than just a sport. Instead, it is a powerful tool that pushes children to grow in life and enhances our community as a whole. Accordingly, we provide a variety of unique basketball programs year-round for all ages and skill levels to enjoy.</p>
                            <div className={classes.but}>
                            <button>Sign Up Now <img src={Photo.ButtonArrow} alt=""/></button>
                            <button>Contact Us</button>
                        </div>
                    </div>
                    <img src={Photo.Betline} alt=""/>
                </section>
            </main>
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
                <p>Caption</p>
                <p>Meet our Staff</p>
                <div className={classes.section5}>
                    <div className={classes.left}>
                        <p>Founder / President</p>
                        <p>Mishel Schwartz</p>
                        <p>Mishel has been passionate about basketball his whole life. He started playing from a young age and worked his way up to represent Toronto at the Maccabi games where he competed with other star athletes from around the world and gained a wealth of experience and knowledge.
                            Prior to founding GTA Mavericks, Mishel was a prominent key to the growth of Thornhill Thunder where he served as the House League Coordinator and Coach. He also worked in many leadership positions at the UJA Federation where he headed many youth initiatives and received invaluable experience working with kids. Needless to say, Mishel is a skilled strategist and leader with the capacity to grow GTA Mavericks into an elite player development centre.
                            After multiple successful entrepreneurial ventures, Mishel decided to start GTA Mavericks in order to help kids pursue their passions and talents, on and off the court.</p>
                        <div className={classes.bot}>
                            <button>Primary Action</button>
                            <button>Secondary Action</button>
                        </div>
                    </div>
                    <div className={classes.right}>
                        <img src={Photo.P2s3} alt=""/>
                    </div>
                </div>
                <img className={classes.img5} src={Photo.Betline5} alt=""/>
            </div>
            <div className={classes.main6}>
                <div className={classes.section5}>
                    <div className={classes.right}>
                        <img src={Photo.P2s6} alt=""/>
                    </div>
                    <div className={classes.left}>
                        <p>Director of Operations</p>
                        <p>Jake Ohana</p>
                        <p>Jake is one of the best up-and-coming coaches that you can find in Canada. He has dedicated his life to the game of basketball and is fuelled by his NCAA playing experience and time training with top talent in the world, including numerous NBA players that he used to play alongside with.

                            Now, he is committed to passing on his extensive knowledge and expertise to help the younger generation achieve their full potential through basketball. Whether it’s helping someone earn a scholarship, improve their jump shot and handles, or simply have fun with the game of basketball, Jake knows what it takes to help your child fulfill their immediate and long-term goals in life and sport.

                            If being the best version of yourself is what you desire, then Coach Jake will put in countless hours to help you achieve that.</p>
                        <div className={classes.bot}>
                            <button>Primary Action</button>
                            <button>Secondary Action</button>
                        </div>
                    </div>
                </div>
                <img src={Photo.Betline6} alt=""/>
            </div>
            <div className={classes.main7}>
                <div className={classes.section7}>
                    <Props2 image={Photo.P2f} text='Player Development Coordinator'></Props2>
                    <Props2 image={Photo.P23} tetx='Little Mavericks Specialist'></Props2>
                    <Props2 image={Photo.p24} tetx='Rep Coach & Trainer'></Props2>
                    <Props2 image={Photo.p25} tetx='Chief Marketing Officer'></Props2>
                </div>
            </div>
        </>
    )
}