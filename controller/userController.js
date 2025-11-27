const db = require('../utilits/db-connection');

const addEntries = (req,res)=>{
    const {name,email} = req.body;
    const insertQuery = `INSERT INTO user(name,email) VALUES(?,?)`

    db.execute(insertQuery,[name,email],(err)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message);
            return;
        }
        console.log('Value has been inserted');
        res.status(200).send(`user with name ${name} succsesfully added`)
    })
}

module.exports = {addEntries}