import bcrypt from 'bcrypt'


export const hashPassword = async (req,res,next) => {
    req.body.password = await bcrypt.hashSync(req.body.password, 10)
    next()
}