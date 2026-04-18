import dotenv from 'dotenv'
import express from 'express'
dotenv.config({
  path: './.env'  
})
const app = express();

console.log(process.env.PORT)

app.listen(process.env.PORT || 3000, () => {
  console.log(`Example app listening on port ${process.env.PORT || 3000}`)
});

import contactRoute from './Route/route.contact.js'

app.use("/api/contacts",contactRoute);