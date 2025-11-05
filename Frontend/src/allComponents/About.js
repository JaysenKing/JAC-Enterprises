import Danielle1 from "./danielle1.png";
import Kayla1 from "./kayla1.png";
import Jaysen1 from "./jaysen1.png";
import Marbue1 from "./marbue1.png";
import Neal1 from "./neal1.png";


function About() {
    return (
        <div>
            <about-header>
            <h2>About</h2>
            <p>This is the about page.</p>
            </about-header>
                <about-body>
                <div>Neal Billig<br></br><br></br>
                    <img src={Neal1} alt="Neal Billig"/>
                </div>
                <br></br><br></br>
                <div>Kayla Buckner<br></br><br></br>
                    <img src={Kayla1} alt="Kayla Buckner"/>
                </div>
                <br></br><br></br>
                <div>Jaysen King<br></br><br></br>
                    <img src={Jaysen1} alt="Jaysen King"/>
                </div>
                <br></br><br></br>
                <div>Marbue Norman<br></br><br></br>
                    <img src={Marbue1} alt="Marbue Norman"/>
                </div>
                <br></br><br></br>
                <div>Danielle Siegel<br></br><br></br>
                <img src={Danielle1} alt="Danielle Siegel"/>
                </div>
                </about-body>
        </div>
    );
}

export default About;
