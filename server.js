const express = require('express')
const app = express();
require('dotenv').config();
//const dns = require('node:dns');
//dns.setServers(['8.8.8.8', '8.8.4.4']);
const db = require('./db');
//const passport = require('./auth');

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // req body
const PORT = process.env.PORT || 3000;

//Import the router files
const userRoutes = require('./routes/userRoutes');
const candidateRoutes = require('./routes/candidateRoutes');

//user the routers
app.use('/user',userRoutes);
app.use('/candidate',candidateRoutes);


app.listen(PORT, ()=>{
    console.log('server listening of PORT 3000');
})
