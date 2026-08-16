// const express = require('express');
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

import notesRoutes from './routes/notesRoutes.js';
import{connectDB} from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';



dotenv.config();


const app = express();
const PORT =process.env.PORT || 3001;
const __dirname = path.resolve();


//middleware to parse JSON bodies - we check it in the production
if(process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173", // Allow requests from this origin
    })
  ); // Enable CORS for all routes
}
app.use(express.json()); 
app.use(rateLimiter); // Apply rate limiting middleware to all routes


//simple custom middleware
// app.use((req, res, next) => {
//     console.log(`Request method: ${req.method}, URL: ${req.url}`);
//     next();
// });


//we can makeroutes for each resource,import them here,use them as middleware
app.use("/api/notes",notesRoutes);

if(process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname,"../thinkboard-frontend/dist"))); //come to dist folder

  app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../thinkboard-frontend", "dist", "index.html"));
  });
}

//afterconnecting DB,start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
  });
});




