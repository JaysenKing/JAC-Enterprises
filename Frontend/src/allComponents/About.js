import Danielle1 from "./danielle1.png";
import Kayla1 from "./kayla1.png";
import Jaysen1 from "./jaysen1.png";
import Marbue1 from "./marbue1.png";
import Neal1 from "./neal1.png";


function About() {
    return (
        <div>
            <h2>About</h2>
            <p>This is the about page.</p>
            <ul>Neal Billig</ul>
                <div>   
                    <img src={Neal1} />
                </div>
            <ul>Kayla Buckner</ul>
                <div>   
                    <img src={Kayla1} />
                </div>
            <ul>Jaysen King</ul>
                <div>   
                    <img src={Jaysen1} />
                </div>
            <ul>Marbue Norman</ul>
                <div>   
                    <img src={Marbue1} />
                </div>
            <ul>Danielle Siegel</ul>
                <div>   
                    <img src={Danielle1} />
                </div>
        </div>
    );
}

export default About;
