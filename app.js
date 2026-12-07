
const express = require('express');
const cors = require('cors');
const app = express();

const taskRoutes = require('./routes/taskRoutes');

app.use(cors());
app.use(express.json());

// Route Tasks
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.send('Server MK-Cloud Berjalan');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan pada port ${PORT}`);
});

