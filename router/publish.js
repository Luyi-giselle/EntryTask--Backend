const express = require('express')
const router = express.Router()

const article_handler = require('../router_handler/publish')
const expressJoi = require('@escook/express-joi')
const { publish_schema } = require('../schema/article')

router.post('/publish',expressJoi(publish_schema),article_handler.publish)


module.exports = router; 