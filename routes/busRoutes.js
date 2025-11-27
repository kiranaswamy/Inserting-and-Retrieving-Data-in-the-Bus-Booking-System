const express = require('express');
const route = express.Router();
const busController = require('../controller/busControll');

route.post('/add',busController.addEntries)

module.exports = route