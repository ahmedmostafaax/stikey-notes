

import express from 'express'
import { addNote, allNote, deleteNote, updateNote } from './note.controller.js'
import { Auth } from '../../middleware/Auth.js'


const noteRouter = express.Router()

noteRouter.use(Auth)
noteRouter.route('/notes').get(allNote).post(addNote)
noteRouter.route('/notes/:id').put(updateNote).delete(deleteNote)









export default noteRouter