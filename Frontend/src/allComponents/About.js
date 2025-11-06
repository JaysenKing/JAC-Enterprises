import Danielle1 from "./images/danielle1.png";
import Kayla1 from "./images/kayla1.png";
import Jaysen1 from "./images/jaysen1.png";
import Marbue1 from "./images/marbue1.png";
import Neal1 from "./images/neal1.png";
import CodeBustersLogo from "./images/CodeBustersLogo.png"


function About() {
    return (
        <div className="about-container">

            <div className={"about-body"}>
                <h2>ABOUT</h2>
                <div>   
                    <img src={CodeBustersLogo} width={300} height={375} alt="CodeBusters"/>
                </div>
                <div>Neal Billig<br></br><br></br>
                    <img src={Neal1} alt="Neal Billig"/>
                    <p>Here lies Neal's Bio!</p>
                </div>
                    <br></br><br></br>
                <div>Kayla Buckner<br></br><br></br>
                    <img src={Kayla1} alt="Kayla Buckner"/>
                    <p>Here lies Kayla's Bio!</p>
                </div>
                    <br></br><br></br>
                <div>Jaysen King<br></br><br></br>
                    <img src={Jaysen1} alt="Jaysen King"/>
                    <p>Here lies Jaysen's Bio!</p>
                </div>
                    <br></br><br></br>
                <div>Marbue Norman<br></br><br></br>
                    <img src={Marbue1} alt="Marbue Norman"/>
                    <p>Here lies Marbue's Bio!</p>
                </div>
                    <br></br><br></br>
                <div>Danielle Siegel<br></br><br></br>
                <img src={Danielle1} alt="Danielle Siegel"/>
                    <p>Here lies Danielle's Bio!</p>
                </div>
            </div>
        </div>  
)}
export default About;
