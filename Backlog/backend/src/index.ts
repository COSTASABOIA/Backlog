import express from 'express';
import cors from 'cors';
import {pool} from './database.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
    const result = await pool.query('SELECT NOW()');
    res.json({ status: 'ok', time: result.rows[0]});
});

app.listen(3002, () => console.log('Servidor rodando na porta 3002'));