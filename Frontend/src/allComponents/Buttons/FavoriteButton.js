function FavoriteButton({ favProp }) {

    const fetchFavorites = () => {
        fetch(" ", {
            headers: {
                Accept: "application/json"
            },
        }).then((response) => { 
            if (!response.ok) {
                throw new Error("Network response was not ok!");
            }
            else {
                return response.json(); 
            }
        }) 
        .then((data) => {
            favProp(data);
        })
        .catch((error) => {
    console.error("there was a problem fetching your favorite sites: " + error);
        });    
    };

    return <button onClick={fetchFavorites}>Show Favorite Space Websites!</button>
}

export default FavoriteButton;
