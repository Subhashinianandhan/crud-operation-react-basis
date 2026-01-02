const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

//adding routes
const studentRoutes = require('./routes/studentRoutes');
app.use('/students', studentRoutes);


app.get('/',(req, res) => {
    res.send('student management API is running');
});

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});

