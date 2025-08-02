import express from 'express';
import cors from 'cors';
import Notes from './models/notes.model.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv'
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
const App = express();
App.use(express.json());
App.use(cors({
    origin:'*',
}))
App.get('/',(req,res)=>{
    res.send('Hello World');
})

//add notes
App.post('/add-notes',async (req, res)=>{
const {title, content, tags} = req.body;
if(!title){
    return res.status(400).json({error : true,message :  "Title is required"});
}
if(!content){
    return res.status(400).json({error : true,message :  "Content is required"});
}

try{
const note = new Notes({
    title,
    content,
    tags: tags || [],
})
await note.save();
return res.json({error : false, message : "Note added successfully", note});
}catch(error){
return res.status(500).json({error : true, message : "Internal Server Error"});
}
})

//Edit Notes
App.put('/edit-notes/:noteId',async (req, res)=>{
const noteId =req.params.noteId;
const {title,content,tags,isPinned} = req.body;
if(!title && !content && !tags){
    return res.status(400).json({error:true,message:"No Changes Provided"});
}

try {
    const note = await Notes.findOne({_id:noteId})
    if(!note) return res.status(404).json({error:true,message:"Note Not  Found"})
    if(title) note.title = title
    if(content)  note.content = content
    if(tags) note.tags = tags
    if(isPinned) note.isPinned = isPinned
    await note.save()
    return res.json({error:false,note,message:"Note Editted Successfully"})

} catch (error) {
    return res.status(500).json({
        error:true,
        message : "Internal Server Error"
    })
}
})

//Get All Notes
App.get('/get-all-notes',async (req, res)=>{
try {
    const notes = await Notes.find({}).sort({createdAt: -1});
    return res.json({error: false, notes,message : "All Notes Fetched Successfully"});
}catch (error){
    return res.status(500).json({error: true, message: "Internal Server Error"});
}
})

//Delete Notes
App.delete('/delete-note/:noteId',async (req, res)=>{
const noteId = req.params.noteId;
try {
    const note  = await Notes.findOne({_id:noteId});
    if(!note) return res.status(404).json({error:true,message:"Note Not Found"});
    await Notes.deleteOne({_id:noteId});
    return res.json({error:false,message:"Note Deleted Successfully"});
} catch (error) {
    return res.status(500).json({error:true,message:"Internal Server Error"});
}
})

//Update isPinned Status
App.put('/update-isPinned/:noteId',async (req, res)=>{
const noteId =req.params.noteId;
const {isPinned} = req.body;

try {
    const note = await Notes.findOne({_id:noteId})
    if(!note) return res.status(404).json({error:true,message:"Note Not  Found"})
     note.isPinned = isPinned || false;
    await note.save()
    return res.json({error:false,note,message:"Note Editted Successfully"})

} catch (error) {
    return res.status(500).json({
        error:true,
        message : "Internal Server Error"
    })
}
})

//Search Notes
App.get('/search-notes',async (req, res)=>{
const {query} = req.query;
if(!query){
    return res.status(400).json({error:true,message:"Search Query is required"});
}
try {
    const matchingNotes = await Notes.find({
        $or: [
            { title: { $regex: new RegExp(query,'i')} },
            { content: { $regex: new RegExp(query,'i') } },
            // { tags: {$regex: new RegExp(searchQuery,'i') } }
        ],
    })
    return res.json({
        error:false,
        notes : matchingNotes,
        message : "Notes matching the search query fetched successfully"
    })
} catch (error) {
   return res.status(500).json({
        error:true,
        message : "Internal Server Error"
    }) 
}
})


App.listen(8000);
export default App;