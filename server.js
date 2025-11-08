const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const machinesRouter = require('./routes/machines');
const repairsRouter = require('./routes/repairs');
const reportsRouter = require('./routes/reports');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors());

// Connect to DB
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jalpooree';
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
};

connectDB().then(() => console.log('Mongo connected')).catch(err => { console.error(err); process.exit(1); });

app.use('/api/machines', machinesRouter);
app.use('/api/repairs', repairsRouter);
app.use('/api/reports', reportsRouter);

app.use((err, req, res, next) => {
  console.error && console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));