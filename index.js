import express from 'express';
import mongoose from 'mongoose';
import dbconnect from './db.js';
import userrouter from './routes/userRoutes.js';
import customerrouter from './routes/customerRoutes.js';
import caserouter from './routes/caseRoutes.js';
const app = express()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dbconnect();
app.use('/', userrouter);
app.use('/customers', customerrouter);
app.use('/cases', caserouter);
   

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});