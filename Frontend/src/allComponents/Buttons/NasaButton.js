import React, { useState } from 'react'; 
import nasaIcon from '../images/NASA.png';


function getRandomDate() {
    const startDate = new Date(1995, 5, 16);
    const endDate = new Date();
    const startTimestamp = startDate.getTime();
    const endTimestamp = endDate.getTime();
    const randomTimestamp = Math.random() * (endTimestamp - startTimestamp) + startTimestamp;
    const randomDate = new Date(randomTimestamp);
    return randomDate.toISOString().split('T')[0];
}


function NasaButton() {
    
    const [fetchedImageUrl, setFetchedImageUrl] = useState(null);

    const fetchNasa = () => {
        const randomDate = getRandomDate();
        console.log("Button was clicked!")
        const nasaApiKey = "uav8JJhHCaKavvQjOVpCt6g0axUcLzd6BuZZcdV5"; 
        const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${nasaApiKey}&date=${randomDate}`;

    fetch(apiUrl, {
    headers: {
        Accept: "application/json"
    },

    }).then((fullHTTPResponse) => { 
        if (!fullHTTPResponse.ok) {
        throw new Error("Network response was not ok!");
        }
        else {
             return fullHTTPResponse.json(); //All is good. Capture the json response we got back from the server
        }
    }) 
        .then((nasaData) => {

            if (!nasaData.url || nasaData.media_type !== 'image') {
            console.warn("NASA returned a video or non-image data. Skipping.");
            return;
            }

        const imageUrl = nasaData.url;

            setFetchedImageUrl(imageUrl);
            
            fetch("http://localhost:8080/api/jac", { 
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({
                imageUrl: imageUrl, 
                }),
            })
            .then(saveResponse => saveResponse.json())
            .then(savedImage => {
                console.log("Image saved to favorites!", savedImage);
            })
            .catch(saveError => {
                console.error("Error saving favorite:", saveError);
            });
        })
        .catch((error) => {
            console.error("The picture didn't save in favorites " + error);
        });
    };

        return (
    <React.Fragment>

        <button  onClick={fetchNasa}>
            <img 
            src={nasaIcon} 
            alt="NasaButton"
            className="Button-container-img"
            />
        </button>

        {fetchedImageUrl && (
            <div className="fetched-image-container" style={{ marginTop: '20px' }}>
                <img src={fetchedImageUrl} alt="Fetched from NASA" style={{ maxWidth: '80%', width:'100%', margin: '0 auto' }} />
            </div>
        )}
        </React.Fragment>
    )
}

export default NasaButton;