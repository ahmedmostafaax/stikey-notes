
import express from 'express'
import { signin, signup } from './user.controller.js'
import { checkEmail } from '../../middleware/checkEmail.js'
import { hashPassword } from '../../middleware/hashPassword.js'




const userRouter = express.Router()
userRouter.post('/v1/signup', checkEmail ,hashPassword , signup)
userRouter.post('/v1/signin', signin)



export default userRouter