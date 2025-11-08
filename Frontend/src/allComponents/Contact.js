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
                        <a href="mailto:billigneal@gmail.com" target="_blank" rel="noopener noreferrer">Neal Billig</a> 
                        </li>
                        <li>   
                        <a href="mailto:kmbuckner85@gmail.com" target="_blank" rel="noopener noreferrer">Kayla Buckner</a> 
                        </li>
                        <li>   
                        <a href="mailto:jaysen.king79@gmail.com" target="_blank" rel="noopener noreferrer">Jaysen King</a> 
                        </li>
                        <li>
                        <a href="mailto:marbuenorman01@gmail.com" target="_blank" rel="noopener noreferrer">Marbue Norman</a> 
                        </li>
                        <li>
                        <a href="mailto:daniellesiegel78@gmail.com" target="_blank" rel="noopener noreferrer">Danielle Siegel</a> 
                        </li>
                    </ul>
                    </div>

            </div>
        </div>
    );
}

export default Contact;
