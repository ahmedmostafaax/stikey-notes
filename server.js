import express from 'express'
import { connectDB } from './database/dbConnection.js'
import userRouter from './src/modules/userModule/user.routes.js'
import noteRouter from './src/modules/noteModule/note.routes.js'
const app = express()
const port = 3000
app.use(express.json())

app.use(userRouter)
app.use(noteRouter)

connectDB()
app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))