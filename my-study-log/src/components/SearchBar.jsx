//검색 컴포넌트
function SearchBar(props) {
  return (
    <div className="search-area">
      <input
        type="text"
        value={props.searchTerm}
        onChange={(event) => props.onSearchChange(event.target.value)}
        placeholder='학습 제목 검색'
      />

      <button onClick={props.onReset}>
        검색 초기화
      </button>
    </div>
  )
}

export default SearchBar