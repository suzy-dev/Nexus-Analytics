import express from 'express';
import cors from 'cors';
import dashboardRoutes from './src/routes/dashboard.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ message: 'API Nexus Analytics rodando' });
});

app.use('/api/dashboard', dashboardRoutes);

app.listen(PORT, () => {
    console.log(`🔥 Servidor rodando na porta ${PORT}`);
});
