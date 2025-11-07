function NasaButton({ space }) {
    const fetchNasa = () => {
        fetch("https://spaceplace.nasa.gov/", {
            headers: {
                Accept: "application/json"
            },
            // .then can return values
        }).then((fullHTTPResponse) => { //fullHTTPResponse is the result of the promise of the fetch. It is an argument in an anonymous function
            if (!fullHTTPResponse.ok) {
                throw new Error("Network response was not ok!");
            }
            else {
                return fullHTTPResponse.json(); //All is good. Capture the json response we got back from the server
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
