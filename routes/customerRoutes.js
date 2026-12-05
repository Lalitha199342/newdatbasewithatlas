import express from 'express';
import Customer from '../models/customerModel.js';

import {
  addRegisteredCustomer,
  Getallcustomers,
  DisplayparticularCustomer,
  updateRegisteredCustomer,
  DeleteRegisteredCustomer
} from '../controllers/customerControllers.js'; 

const customerrouter = express.Router();

customerrouter.post('/addcustomer', addRegisteredCustomer);
customerrouter.get('/getcustomers', Getallcustomers);
customerrouter.get('/customer/:id', DisplayparticularCustomer);
customerrouter.patch('/updatecustomer/:id', updateRegisteredCustomer);
customerrouter.delete('/deletecustomer/:id', DeleteRegisteredCustomer);


export default customerrouter;
