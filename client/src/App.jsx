import React, { useState ,useEffect} from 'react'
import SearchBar from './components/SearchBar'
import NoteCard from './components/NoteCard';
import AddEditNotes from './components/AddEditNotes';
import Modal from 'react-modal'
import axiosInstance from './utils/axiosInstance';
import moment from 'moment'

function App() {
 const [allNotes , setAllNotes] = useState([]);


  //Get All Notes
  const getAllNotes = async () =>{
    try {
      const response = await axiosInstance.get('/get-all-notes');
      if(response.data && response.data.notes){
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.log("An unexpected error occurred : ",error)
    }
  }
//Delete Note
const handleDeleteNote = async (data) =>{
  const noteId = data._id;
    try {
    const response = await axiosInstance.delete(`/delete-note/${noteId}`);
    if(response.data && !response.data.error){
    getAllNotes();
    }
    
   } catch (error) {
    if(error.response && error.response.data && error.response.data.message){
      console.log(error.response.data.message);
   }
  }
}
 
  const [isSearch, setIsSearch] = useState(false);
  const [searchQuery,setSearchQuery] = useState("");


  const clearSearch = ()=>{
    setSearchQuery("");
  }
//Seach For a Notes
const onSearchNote = async (query) =>{
try {
  const response = await axiosInstance.get(`/search-notes?query=${query}`,{
    params:{query}
  });
  if(response.data && response.data.notes){
    setIsSearch(true);
    setAllNotes(response.data.notes)
  }
} catch (error) {
  console.log(error);
}
}

const hendleSearch = ()=>{
if(isSearch){
  onSearchNote(searchQuery);
}
  }
  const [openAddModal,setOpenAddModal]=useState({
        isShown:false,
        type : 'add',
        data:null
    })

const handleEditNote = (noteDetails) =>{
  setOpenAddModal({
    isShown:true,
    data: noteDetails,
    type:'edit'
  })
}
const closeModel = () =>{
  setOpenAddModal({isShown:false,type:'add',data:null})
}

useEffect(() => {
  getAllNotes();
}, [])

  return (
    <div className='w-full'>
     <SearchBar
     value={searchQuery}
     onChange={({target})=>setSearchQuery(target.value)}
     handleSearch={hendleSearch}
     onClearSearch={clearSearch}
     />
     <div className='max-w-[1200px] mx-auto'>
      <div className='grid grid-cols-3 gap-5'>
        {allNotes && allNotes.length > 0 ? allNotes.map((item) => (
    <NoteCard
    key={item._id}
     title={item.title}
     date={moment(item.createdAt).format('DD MMM YYYY')}
     content={item.content}
     tags={item.tags}
     isBookMark={item.isPinned}
     onBookMarkNote={()=>{}}
     onEdit={()=>handleEditNote(item)}
     onDelete={()=>{handleDeleteNote(item)}}
     />
        )) : (
          <div></div>
        )}

     </div>
     <div className='mt-10 flex items-center justify-center'>
        <button className='text-white bg-[#FD7A69] hover:bg-[#0000FF] px-5 py-4 border-0 text-[16px] rounded cursor-pointer' onClick={()=>{setOpenAddModal({isShown:true,type:'add',data:null})}}>Add Note</button>
     </div>
     </div>

    <Modal
    isOpen = {openAddModal.isShown}
    onRequestClose={()=>{}}
    style={{
      overlay:{
        backgroundColor : "rgba(0,0,0,0.2)"
      }
    }}
    contentLabel =""
    className="max-w-[50%] p-8 mx-auto mt-14 rounded-2xl bg-white"
    >
     <AddEditNotes 
     type={openAddModal.type}
     noteData={openAddModal.data}
     onClose={()=>{closeModel()}}
     getAllNotes={getAllNotes}
     />
     </Modal>
    </div>
  )
}

export default App