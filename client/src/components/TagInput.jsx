import React, { useState } from 'react'
import { IoAddCircle ,IoCloseOutline } from "react-icons/io5";


function TagInput({tags,setTags}) {
    const [inputValue,SetInputValue]=useState("");
    const handleChange=(e)=>{
        SetInputValue(e.target.value);
    }
    const addNewTag=()=>{
        if(inputValue.trim()!==""){
            setTags([...tags,inputValue.trim()])
            SetInputValue("");
        }
    }
    const handleKeyDown =(e)=>{
        if(e.key =="Enter"){
            addNewTag();
        }
    }
    const handleTagRemove =(tagRemove)=>{
        setTags(tags.filter((tag)=>tag !==tagRemove))
    }
  return (
    <div className='mb-8'>
  

        <div className='flex items-center mt-4 gap-4 '>
            <input onChange={handleChange}  onKeyDown={handleKeyDown} value={inputValue} type="text" placeholder='Add Tags' className='bg-transparent border-2 p-2 rounded outline-none border-slate-400'/>
            <button onClick={()=>{addNewTag()}}>
             <IoAddCircle className='text-2xl text-slate-400 hover:text-[#0000ff] cursor-pointer'/>
            </button>
        </div>
    
              {tags?.length > 0 && (
            <div className='flex items-center gap-2 mt-4 flex-wrap'>
              {tags.map((tag,index)=>(
               <span key={index} className='flex gap-1.5 border-2 border-[#0000ff] p-2 rounded-full bg-[#6767ff3b]'>
               #{tag}
               <button onClick={()=>{handleTagRemove(tag)}}><IoCloseOutline className='text-[1.2rem] cursor-pointer'/></button>
               </span>
              ))}
            </div>
        )}
   
    </div>
  )
}

export default TagInput