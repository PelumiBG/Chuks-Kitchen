import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import { connectDB } from './src/configs/db.js';
import userRoutes from './src/routes/authRoute.js';
import { seedAdmin } from './src/admin/seed.js';
import { errorHandler } from './src/middlewares/errorHandler.js';
import foodRoute from './src/routes/food.route.js';
import orderRoute from './src/routes/order.route.js';
import cartRoute from './src/routes/cart.route.js';

dotenv.config();
await connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors({
    origin: [
        process.env.CLIENT_URL || 'http://localhost:3000',
        'https://chuks-kitchen.onrender.com'
    ],
    credentials: true,
    limit: '10mb'
}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.render('index', { title: 'Chuks Kitchen' });
})

app.use('/api', userRoutes);
app.use('/api/order', orderRoute);
app.use('/api/food', foodRoute);
app.use('/api/cart', cartRoute)

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        await seedAdmin();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }catch(error){
        console.error('Error starting server:', error);
    }
};

startServer();