import jwt from 'jsonwebtoken'


export const Auth = async (req,res)=>{
    let token = req.header("token")
    jwt.verify(token , 'note132',async(err , decoded)=>{
        if(err) return res.json({message:"invalid token"})
            next()
    })
}
