const express = require('express');
const cors = require('cors'); 
const { PORT } = require("./config"); 

const profileRoutes = require('./routes/profiles.routes');
const categoryRoutes = require('./routes/categories.routes');
const userRoutes = require('./routes/users.routes');
const stateRoutes = require('./routes/states.routes');
const newsRoutes = require('./routes/news.routes');
const authRoutes = require('./routes/AuthRoute');

const app = express();


app.use(cors());

app.use(express.json({ limit: '50mb' }));

app.use('/api/profiles', profileRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);
app.use('/api/states', stateRoutes);
app.use('/api/news', newsRoutes); 
app.use('/api/auth', authRoutes);     


app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
});

module.exports = app;