import React from 'react'
import { FaRegBookmark,FaBookmark  } from "react-icons/fa6";

function NoteCard({
    title,
    date,
    content,
    tags,
    isBookMark,
    onEdit,
    onDelete,
    onBookMarkNote
}) {
  return (
    <div className='p-4 bg-white rounded-xl'>
        <div className='flex w-full justify-between mb-3'>
            <div>
                <h1 className='font-semibold text-[18px]'>{title}</h1>
                <span className='text-slate-400'>{date}</span>
            </div>
            <span className='inline text-2xl' onClick={onBookMarkNote}>
        {isBookMark ?<FaBookmark className='cursor-pointer text-[#FD7A69]'/> : <FaRegBookmark className='cursor-pointer hover:text-[#FD7A69]'/>}
            </span>
        </div>
        <p> {content}</p>
        <div className='flex gap-1 mt-3'>
            {tags && tags.length > 0 ? tags.map((tag, index) => (
            <span key={index} className='px-2 py-1 bg-[#dedeff] rounded-full text-[12px] text-[#0000FF]'>#{tag}</span>
            )) : (
                <div></div>
            )}
           
        </div>
        <div className='flex items-start gap-5 mt-5'>
            <button onClick={onEdit} className='text-white bg-[#FD7A69] hover:bg-[#0000FF] py-2 px-4 border-0 text-[14px] rounded cursor-pointer'>Edit</button>
            <button onClick={onDelete} className='text-white bg-[#6742F5] hover:bg-[#0000FF] py-2 px-4 border-0 text-[14px] rounded cursor-pointer'>Delete</button>
        </div>
    </div>
  )
}

export default NoteCard