import classes from "../Page3/Page3.module.scss";
import {Link} from "react-router-dom";
import {Photo} from "../assets/Fhoto.js"
import Props1, {Props2,Props3} from "../assets/Props.jsx";

export default function Page3() {
    return (
        <>
            <main>
                <div className={classes.main}>
                    <section className={classes.section1}>
                        <div className={classes.cont}>
                            <p>GTA Mavericks</p>
                            <p>Got a minute? We’ve got what your Childs need to become a champ! Check out our blog for the latest news on youth development topics, including fitness , Basketball and Education!</p>
                            <div className={classes.but}>
                                <button>Sign Up Now <img src={Photo.ButtonArrow} alt=""/></button>
                                <button>Contact Us</button>
                            </div>
                        </div>
                        <img className={classes.imgMainCont} src={Photo.Betline} alt=""/>
                    </section>
                    <div className={classes.main2}>
                        <div className={classes.section2}>
                            <div className={classes.cont}>
                                <Props3></Props3>
                                <Props3></Props3>
                                <Props3></Props3>
                                <Props3></Props3>
                                <Props3></Props3>
                                <Props3></Props3>
                                <Props3></Props3>
                                <Props3></Props3>
                            </div>
                            <button>Primary Action</button>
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