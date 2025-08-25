// const express = require('express');
// const bodyParser = require('body-parser');
// const viewEngine = require('./config/viewEngine');
// const connectDB = require('./config/configdb');
// const initWebRoutes = require('./route/web.js');
// require('dotenv').config();

import express, { Application } from 'express';
import bodyParser from 'body-parser';
import viewEngine from './config/viewEngine';
import connectDB from './config/configdb';
import initWebRoutes from './route/web';
import dotenv from 'dotenv';

dotenv.config();
  
const app: Application = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
viewEngine(app);
initWebRoutes(app);
connectDB();

const port: number = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});