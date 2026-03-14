import mongoose from "mongoose"


const schema = mongoose.Schema({

    title:String,
    description:String,
    createdBy:{
        type:mongoose.Types.ObjectId,
        ref:"user"
    }

},{timestamps:true})

export const noteModel = mongoose.model('note' , schema)