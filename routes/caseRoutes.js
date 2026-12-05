import express from 'express';

import {
  addCase,
UpdateCase,
UpdateCasebyId,



} from '../controllers/caseControllers.js';

const caserouter = express.Router();

caserouter.post('/', addCase);


caserouter.patch('/:id', UpdateCase);
caserouter.patch('/update/:id', UpdateCasebyId);

export default caserouter;
