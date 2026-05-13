// const express = require('express');
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import notesRoutes from './routes/notesRoutes.js';
import{connectDB} from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';


dotenv.config();


const app = express();
const PORT =process.env.PORT || 3001;


//middleware to parse JSON bodies
app.use(
  cors({
    origin: "http://localhost:5173", // Allow requests from this origin
  })
); // Enable CORS for all routes
app.use(express.json()); 
app.use(rateLimiter); // Apply rate limiting middleware to all routes


//simple custom middleware
app.use((req, res, next) => {
    console.log(`Request method: ${req.method}, URL: ${req.url}`);
    next();
});


//we can makeroutes for each resource,import them here,use them as middleware
app.use("/api/notes",notesRoutes);

//afterconnecting DB,start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
  });
});



//mongodb+srv://mgdso2003_db_user:EQZ3BFRFsR6dJujL@cluster0.o7g2udc.mongodb.net/?appName=Cluster0


//2nd one without srv-------:  

//mongodb://mgdso2003_db_user:<db_password>@ac-dz7z79w-shard-00-00.o7g2udc.mongodb.net:27017,ac-dz7z79w-shard-00-01.o7g2udc.mongodb.net:27017,ac-dz7z79w-shard-00-02.o7g2udc.mongodb.net:27017/?ssl=true&replicaSet=atlas-7yiu01-shard-0&authSource=admin&appName=Cluster0