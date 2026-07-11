function Search({
  onSearchChange,
  onSearchClick,
  onSearchKeyDown,
  searchValue,
  searchIcon,
}) {
  return (
    <div className="header__search">
      <input
        className="header__input"
        type="text"
        placeholder="What are you looking for?"
        value={searchValue}
        onChange={onSearchChange}
        onKeyDown={onSearchKeyDown}
      />
      <img
        className="header__input-icon"
        src={searchIcon}
        alt="Иконка"
        onClick={onSearchClick}
      />
    </div>
  );
}

export default Search;
