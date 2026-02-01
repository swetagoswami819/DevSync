import { useState } from 'react';
import './searchBar.css';

function SearchBar(){
    const[searchTerm , setSearchTerm] = useState("");
    return(
       
        <div className = "search">
           
                <input type="text" value={searchTerm} id="search-bar" onChange={(e)=>setSearchTerm(e.target.value)} placeholder="search here" />
    
        </div>
       
    )
}

export default SearchBar;