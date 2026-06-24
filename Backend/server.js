require('dotenv').config()
const express = require('express');
const connectDb = require('./db/connectDb');
const productRoutes = require('./routes/productRoutes');

const app = express();

connectDb()

app.use(express.json())


app.use('/products',productRoutes)


app.listen(3000,()=>{
  console.log("server running"); 
})


// FjXa9HSNQylk5gft
// mongodb+srv://abhiramiappukuttan2003_db_user:FjXa9HSNQylk5gft@cluster0.7uyranq.mongodb.net/?appName=Cluster0