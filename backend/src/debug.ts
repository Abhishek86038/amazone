console.log('Importing express...');
import express from 'express';
console.log('Importing cors...');
import cors from 'cors';
console.log('Importing dotenv...');
import dotenv from 'dotenv';
console.log('Importing authRoutes...');
import authRoutes from './routes/authRoutes';
console.log('Importing productRoutes...');
import productRoutes from './routes/productRoutes';
console.log('Importing orderRoutes...');
import orderRoutes from './routes/orderRoutes';

console.log('All imports completed successfully!');

const app = express();
const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Debug server running on port ${PORT}`);
});
