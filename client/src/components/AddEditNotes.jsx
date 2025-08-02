import React, { useState }  from 'react'
import TagInput from './TagInput'
import {IoCloseOutline } from "react-icons/io5";
import axiosInstance from '../utils/axiosInstance';


function AddEditNotes({noteData,type,getAllNotes,onClose}) {

  const [title,setTitle]=useState(noteData?.title||"");
  const [content,setContent]=useState(noteData?.content||"")
  const [tags,setTags]=useState(noteData?.tags||[]);
  const [error,setError]=useState([]);

  //Add Note
  const addNewNote =async ()=>{
   try {
    const response = await axiosInstance.post('/add-notes',{
      title,
      content,
      tags
    })
    if(response.data && response.data.note){
    getAllNotes();
    onClose();
    }
    
   } catch (error) {
    if(error.response && error.response.data && error.response.data.message){
      setError(error.response.data.message);
   }
  }
  }
  //Edit Note
  const editNote =async ()=>{
    const noteId = noteData._id;
    try {
    const response = await axiosInstance.put(`/edit-notes/${noteId}`,{
      title,
      content,
      tags
    })
    if(response.data && response.data.note){
    getAllNotes();
    onClose();
    }
    
   } catch (error) {
    if(error.response && error.response.data && error.response.data.message){
      setError(error.response.data.message);
   }
  }
  }
  
  const handleAddNote =()=>{
    if(!title){
      setError("Please Enter the Title");
      return;
    }
    if(!content){
      setError("Please Enter the Content");
      return;
    }
    setError("")
    if(type === "edit"){
      editNote();
    }else{
      addNewNote();
    }
  }
  return (
    <div className='relative'>
      <button
      onClick={onClose}
      className='w-10 h-10 rounded-full flex items-center justify-center border-2 border-slate-400 absolute -top-3 -right-3'
      >
      <IoCloseOutline className='text-2xl text-slate-400 hover:text-black cursor-pointer'/>
      </button>

        <div className='flex flex-col gap-2'>
            <label className='text-2xl font-semibold'>Title</label>
            <input value={title} onChange={({target})=>setTitle(target.value)} type="text" placeholder='Add Title' className='text-[1.2rem] outline-0 bg-slate-100 px-3 py-2 rounded'/>
        </div>
        <div className='flex flex-col gap-2 mt-3'>
            <label className='text-2xl font-semibold'>Content</label>
            <textarea value={content} onChange={({target})=>setContent(target.value)} type="text" className='text-[1.2rem] outline-0 bg-slate-100 px-3 py-2 rounded' placeholder='Add Content' rows={10}></textarea>
        </div>
        <div className='mt-3'>
            <label className='text-2xl font-semibold'>Tags</label>
            <TagInput tags={tags} setTags={setTags}/>
        </div>
        {error && <p className='text-red-500 text-xl'>{error}</p> }
        <button onClick={()=>handleAddNote()} className='text-white bg-[#FD7A69] hover:bg-[#0000FF] w-full py-3 border-0 text-[18px] rounded cursor-pointer'>{type==='edit'?'UPDATE':'ADD'}</button>
    </div>
  )
}


export default AddEditNotes;