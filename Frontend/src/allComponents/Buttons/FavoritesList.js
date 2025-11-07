function FavoritesList({ favs }) {
  return (
      <ul>
        {favs.map((fav) => (
        <li key={fav.id}>{fav.text}</li>
        ))}
      </ul>
  );
}

export default FavoritesList;
