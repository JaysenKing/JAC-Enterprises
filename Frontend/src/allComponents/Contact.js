import codebustersemail from "./images/codebustersemail.png"

function Contact() {
    return (   
        <div className="contact-container">

        <div className={"contact-body"}>
            <h2>E-MAIL US!</h2>
            <h5>Click on the person you would like to contact!</h5>
                <div>   
                    <img src={codebustersemail} width={250} height={325} alt="CodeBusters"/>
                </div>
                    <div>   
                    <ul className="no-bullets">
                        <li>
                        <a href="mailto:billigneal@gmail.com">Neal Billig</a> 
                        </li>
                        <li>   
                        <a href="mailto:kmbuckner85@gmail.com">Kayla Buckner</a> 
                        </li>
                        <li>   
                        <a href="mailto:jaysen.king79@gmail.com">Jaysen King</a> 
                        </li>
                        <li>
                        <a href="mailto:marbuenorman01@gmail.com">Marbue Norman</a> 
                        </li>
                        <li>
                        <a href="mailto:daniellesiegel78@gmail.com">Danielle Siegel</a> 
                        </li>
                    </ul>
                    </div>

            </div>
        </div>
    );
}

export default Contact;
