import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import fileRoutes from './routes/upload';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/api', fileRoutes);

const uri = process.env.MONGO_URI;
console.log('🔍 Mongo URI:', JSON.stringify(uri)); // logs it with quotes

mongoose.connect(uri || '')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

export default app;
