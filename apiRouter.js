const express = require('express')
const apiRouter = express.Router()

module.exports = apiRouter

const apiRouter = require('./apiRouter.js')
app.use('/api',apiRouter)