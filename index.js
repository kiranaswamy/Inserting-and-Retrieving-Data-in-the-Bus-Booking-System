const express = require('express');
const app = express()

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes')

const db = require('./utilits/db-connection')

app.use(express.json());

app.get('/',(req,res)=>{
    res.send('server is created')
})
app.use('/users',userRoutes);
app.use('/buses',busRoutes)

app.listen(3000,()=>{
    console.log('server is running')
})