import React from "react";
import { FaSearch } from "react-icons/fa";

const Search = () => {
  return (
    <div className="flex relative">
      <input
        type="text"
        placeholder="Search for Products..."
        className="focus:outline-none text-black w-full"
      />

      <button className="btn btn-soft rounded-full hover:bg-[#FF5252] hover:text-white ">
        <FaSearch size={15}></FaSearch>
      </button>
    </div>
  );
};

export default Search;
