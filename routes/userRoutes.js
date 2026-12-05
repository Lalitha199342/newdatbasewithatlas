import express from 'express';
import {
  getallusers
} from '../controllers/userController.js';

const userrouter = express.Router();


userrouter.get('/', getallusers);


export default userrouter;
