const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use('/students', require('./routes/student.routes'));
app.use('/courses', require('./routes/course.routes'));
app.use('/enroll', require('./routes/enrollment.routes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
