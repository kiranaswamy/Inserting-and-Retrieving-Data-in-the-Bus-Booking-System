const mysql = require('mysql2');

const connection  = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Kiran@123',
    database:'demo'
})

connection.connect((err)=>{
    if(err){
        console.log('Error');
        return;
    }
    console.log('connection has been created')
    
    const creationQuery = `create table IF NOT EXISTS users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(50)
    )`

    const busTabel = `create table IF NOT EXISTS bus(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(20),
    totalSeats VARCHAR(50),
    availableSeats VARCHAR(50)
    )`
    connection.query(creationQuery,(err,res)=>{
        if(err){
            console.log(err);
            return;
        }
        console.log('user tabel is created')

        connection.query(busTabel,(err,res)=>{
            if(err){
                console.log(err);
                return
            }
            console.log('bus tabel is created')
        })
    })
})

module.exports = connection