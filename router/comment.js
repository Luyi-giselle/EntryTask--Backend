const express = require('express')
const router = express.Router()
const comment_handler = require('../router_handler/comment')
const { comment_schema } = require('../schema/comment.js')
const expressJoi = require('@escook/express-joi')

// 发表评论
router.post('/add', expressJoi(comment_schema), comment_handler.addComment)

// 获取评论列表
router.get('/list', comment_handler.getCommentList)

module.exports = router;