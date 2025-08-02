import React from 'react'
import { BiSearchAlt } from "react-icons/bi";
import { MdClear } from "react-icons/md";

function SearchBar({value,onChange,handleSearch,onClearSearch}) {
  return (
    <div className='w-full py-[60px]'>
        <div className='max-w-[1200px] mx-auto flex items-center justify-center py-[40px] bg-[#F7BDB9] rounded-xl gap-4'>
        <div className='flex px-5 py-4 bg-white gap-2 rounded transition-all'>
        <input 
        type="text"
        placeholder='Search Notes'
        value={value}
        onChange={onChange}
        className='outline-none bg-transparent text-[16px]'
        />
        {value && <MdClear className='text-2xl cursor-pointer text-slate-400 hover:text-black' onClick={onClearSearch}/>}
        <BiSearchAlt className='text-2xl cursor-pointer text-slate-400 hover:text-black' onClick={handleSearch}/>
        </div>
        <button className='text-white bg-[#FD7A69] hover:bg-[#0000FF] px-5 py-4 border-0 text-[16px] rounded cursor-pointer'>Add Note</button>
        </div>
    </div>
  )
}

export default SearchBar