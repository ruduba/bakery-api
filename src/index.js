import express from 'express';

import v1Router from './v1/routes/index.js';
const app = express();
const PORT = process.env.PORT || 5000;



app.use('/v1', v1Router);




app.listen(PORT,() =>{
    console.log("app is running on port "+PORT);
} )