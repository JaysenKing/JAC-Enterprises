function NasaButton({ space }) {
    const fetchNasa = () => {
        fetch("https://spaceplace.nasa.gov/", {
            headers: {
                Accept: "application/json"
            },

        }).then((fullHTTPResponse) => { 
            if (!fullHTTPResponse.ok) {
                throw new Error("Network response was not ok!");
            }
            else {
                return fullHTTPResponse.json(); 
            }
        }) 
        .then((jsonFromRequest) => {
            space(jsonFromRequest.spaceImage);
        })
        .catch((error) => {
    console.error("The picture didn't save in favorites " + error);
        });    
    };

    return <button onClick={fetchNasa}>Get your space picture!</button>
}

export default NasaButton;
