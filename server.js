const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/api/reservations', (req, res) => {
    const reservation = req.body;
    console.log('New reservation received:', reservation);

    res.status(200).json({
        success: true,
        message: 'Reservation booked successfully!',
        data: reservation
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
