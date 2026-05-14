const express = require('express')
const dotenv = require('dotenv').config()
const colors = require('colors')
const cors = require('cors');
const {errorHandler}= require('./middleware/erroreMiddleware')
const connectDB = require ('./config/db')
const port= process.env.PORT || 3000

connectDB()

const app = express()
const corsOptions = {
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 204,
}

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json())
app.use(express.urlencoded({extended : false}))
app.use('/api/events', require('./Routes/eventRoutes'))
app.use('/api/users', require('./Routes/userRoutes'))

  
  app.use(errorHandler);
  
  app.listen(port, () => console.log(`Server started on port ${port}`));