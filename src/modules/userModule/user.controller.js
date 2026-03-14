import { userModel } from "../../../database/models/user.model.js"
import bcrypt from 'bcrypt'


/////////////////////////sign up //////////////////////////  
const signup = async (req , res) =>{
    await userModel.insertMany(req.body)
    res.json({message:"success"})
}

////////////////////////// sign in //////////////////////

const signin = async (req , res) =>{
    let user = await userModel.findOne({ email:req.body.email })
        if(user && bcrypt.compareSync(req.body.password , user.password))
            return res.json({message:"login successufly"})
        res.json({message:"incorrect email or password"})
    
}


export {
    signup,
    signin
}