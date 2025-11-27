const db = require('../utilits/db-connection');

const addEntries = (req,res)=>{
    const {busNumber,totalSeats,availableSeats} = req.body;
    const insertQuery = `INSERT INTO bus(busNumber,totalSeats,availableSeats) VALUES(?,?,?)`

    db.execute(insertQuery,[busNumber,totalSeats,availableSeats],(err)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message);
            return;
        }
        console.log('Value has been inserted');
        res.status(200).send(`bus with Number ${busNumber} succsesfully added`)
    })
}

module.exports = {addEntries}