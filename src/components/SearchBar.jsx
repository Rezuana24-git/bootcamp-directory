function SearchBar ({search,onSearchChange}){
    return(
        <input type="text" placeholder="Search by name or course" 
        value={search} onChange={(event)=> onSearchChange(event.target.value)}/>
    );
}
export default SearchBar;