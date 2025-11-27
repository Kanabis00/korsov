import "../assets/Props.scss";
import {Photo} from "./Fhoto.js";

 function Props1(props) {
    return (
        <>
            <div className="Props_container1">
                <div className="cont">
                    <div className="ctop">
                        <div className='top'>
                            <img src={Photo.Props1} alt=""/>
                            <p className="p1">Zoomerr</p>
                        </div>
                        <p className="p9">Malesuada facilisi libero, nam eu. Quis pellentesque tortor a elementum ut blandit sed pellentesque arcu. Malesuada in faucibus risus velit diam. Non, massa ut a arcu, fermentum, vel interdum.</p>
                    </div>
                    <div className="cbot">
                        <img src={Photo.Props2} alt=""/>
                        <p>Author Name</p>
                        <p>Role</p>
                    </div>
                </div>
            </div>
        </>
    )
}

function Props2(props){
    return (
        <>
            <div className="Props_container2">
                <div className="ctop">
                    <img src={props.image} alt=""/>
                </div>
                <div className="cbot">
                    <h2>Coach Dom</h2>
                    <p>{props.text}</p>
                    <img src={Photo.Soc} alt=""/>
                    <button>Contact Dom</button>
                </div>
            </div>
        </>
    )
}
function Props3(props){
     return (
         <>
         <div className="Props_container3">
             <div className="ctop">
                 <img src={Photo.p10} alt=""/>
             </div>
             <div className="cbot">
                 <div className="top">
                     <p>Category</p>
                     <p>Article Title </p>
                 </div>
                 <p>Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.</p>
                 <div className="cbot2">
                     <img src={Photo.Nav3} alt=""/>
                     <div>
                         <p>Jane Doe</p>
                         <p>Senior Designer</p>
                     </div>
                 </div>
             </div>
         </div>
         </>
     )
}
export {Props2,Props3};
export default Props1;