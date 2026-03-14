import { noteModel } from "../../../database/models/note.model.js"


///////////// add note ////////////////
const addNote = async (req , res) =>{
     await noteModel.insertMany(req.body)
    res.json({message:"success"})
}


//////////// update note /////////////
const updateNote = async (req , res) =>{
     await noteModel.findByIdAndUpdate({_id:req.params.id},{title:"at 7aga" , desc:"ay 7aga"},{new:true})
    res.json({message:"success"})
}

///////////  delete note ////////////
const deleteNote = async (req , res) =>{
    let note = await noteModel.findByIdAndDelete({_id:req.params.id})
    if(!note) return res.json({message:"note is not found"})
    res.json({message:"success"})
}

//////////// all note //////////////

const allNote = async (req , res) =>{
    let note = await noteModel.find().populate("createdBy","name-_id")
    res.json({message:"success",note})
}


export {
    addNote,
    updateNote,
    deleteNote,
    allNote
}