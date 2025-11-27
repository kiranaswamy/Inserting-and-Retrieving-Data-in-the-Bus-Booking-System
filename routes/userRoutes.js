const express = require('express');
const route = express.Router();
const userController = require('../controller/userController');

route.post('/add',userController.addEntries)

module.exports = route