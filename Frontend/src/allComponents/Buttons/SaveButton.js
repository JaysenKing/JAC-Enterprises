function SaveButton({saveProp}) {
    const saveSpaceImage = () => {
        fetch("http://localhost:8080/api/SpaceImage", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body:JSON.stringify({ text: saveProp}),
        })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Site save was unsuccessful");
            } else {
                alert("New site saved as favorite!");
            }
        })
        .catch((error) => {
            console.error("There was a problem saving your favorite site: " + error);
        });
    };

    return <button onClick={saveSpaceImage}>Save as Favorite</button>;
}
export default SaveButton;
