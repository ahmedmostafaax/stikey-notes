import mongoose from "mongoose"

 
export function connectDB(){
    mongoose.connect('mongodb://127.0.0.1:27017/notes')
    .then(()=>{
        console.log('connected to db')
    }
    )
    .catch((err)=>{
        console.log('dbConnect', err)
    })
}
