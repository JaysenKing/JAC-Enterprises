function FavoritesList({ favs }) {
  return (
      <ul style={{ margin: '0', padding: '0', listStyleType: 'none' }}>
        {favs.map((fav) => (
        <li key={fav.id}>{fav.text}</li>
        ))}
      </ul>
  );
}

export default FavoritesList;
