const express = require('express')
const router = express.Router()
const search_handler = require('../router_handler/search')

router.get('/all',search_handler.search)

module.exports = router;