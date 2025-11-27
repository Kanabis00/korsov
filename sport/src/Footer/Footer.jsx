import classes from "../Footer/Footer.module.scss";
import {Photo} from "../assets/Fhoto.js"

export default function Footer() {
    return (
        <>
            <footer>
                <div className={classes.container}>
                    <div className={classes.top}>
                        <img src={Photo.Logo} alt=""/>
                        <div className={classes.tr}>
                            <input type="text" placeholder="Enter your email to get the latest news..."/>
                            <button>Subscribe</button>
                        </div>
                    </div>
                    <div className={classes.middle}>
                        <div className={classes.c1}>
                            <p>Column One</p>
                            <div>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                            </div>
                        </div>
                        <div className={classes.c1}>
                            <p>Column One</p>
                            <div>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                            </div>
                        </div>
                        <div className={classes.c1}>
                            <p>Column One</p>
                            <div>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                                <p>Twenty One</p>
                            </div>
                        </div>
                        <div className={classes.i1}>
                            <p>Join Us</p>
                            <img src={Photo.Social} alt=""/>
                        </div>
                    </div>
                    <div className={classes.bottom}>
                        <p>CompanyName @ 202X. All rights reserved.</p>
                        <div>
                            <p>Eleven</p>
                            <p>Eleven</p>
                            <p>Eleven</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}