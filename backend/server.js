import dotenv from 'dotenv';
import app from './src/app.js';
import './src/config/database.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API listening on :${PORT}`));
