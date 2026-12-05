import mongoose from 'mongoose';
let dbconnect = () => {
    mongoose.connect("mongodb+srv://jwt26:jwt2026@cluster0.zy3nw1y.mongodb.net/testdb")
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.error('Error connecting to MongoDB', err);
        });
};
export default dbconnect;