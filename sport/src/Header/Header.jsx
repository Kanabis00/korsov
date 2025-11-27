import classes from "../Header/Header.module.scss";
import {Link} from "react-router-dom";
import {Photo} from "../assets/Fhoto.js"

export default function Header() {
    return (
        <>
            <header>
                    <nav>
                        <img src={Photo.Logo} alt=""/>
                        <div className={classes.linkcont}>
                            <Link to="/Page1">Home</Link>
                            <Link to="/Page2">About Us</Link>
                            <Link to="/Page3">Blog</Link>
                            <p>Our Sponsors</p>
                            <p>Rep Basketball</p>
                            <p>House Leagues</p>
                        </div>
                        <div className={classes.imgnav}>
                            <img src={Photo.Nav1} alt=""/>
                            <img src={Photo.Nav2} alt=""/>
                            <img src={Photo.Nav3} alt=""/>
                        </div>
                    </nav>
            </header>
        </>
    )
}