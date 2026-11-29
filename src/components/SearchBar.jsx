function SearchBar({
  setSearch,
}) {

  return (

    <input
      className="search-bar"
      type="text"
      placeholder="Search Employee..."
      onChange={(e)=>
        setSearch(
          e.target.value
        )
      }
    />
  );
}
export default SearchBar;