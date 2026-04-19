import dotenv from 'dotenv'
import express from 'express'
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();

app.use(bodyParser.json());

var corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  optionsSuccessStatus: 200 
}
app.use(cors(corsOptions));
dotenv.config({
  path: './.env'  
})

console.log(process.env.PORT)

app.listen(process.env.PORT || 3000, () => {
  console.log(`Example app listening on port ${process.env.PORT || 3000}`)
});

import contactRoute from './Route/route.contact.js'

app.use("/api",contactRoute);