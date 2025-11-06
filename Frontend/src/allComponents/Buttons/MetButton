function MetButton({ art }) {
    const fetchMet = () => {
        fetch("https://archived.metmuseum.org/art/online-features/metkids/", {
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
            art(jsonFromRequest.artImage);
        })
        .catch((error) => {
    console.error("The picture didn't save in favorites " + error);
        });    
    };

    return <button onClick={fetchMet}>Get Met Museum Pictures</button>
}


export default MetButton;