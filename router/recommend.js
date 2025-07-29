const express = require('express')
const router = express.Router()

const recommend_handler = require('../router_handler/recommend')
//获取推荐列表
router.get('/poet', recommend_handler.getRecommend)
//获取诗派列表
router.get('/faction', recommend_handler.getFaction)
//获取朝代列表
router.get('/dynasty', recommend_handler.getDynasty)
//获取诗列表
router.get('/poem', recommend_handler.getPoem)
// 根据ID获取诗歌详情
router.get('/poem/:id', recommend_handler.getPoemById)
//获取词列表
router.get('/ci', recommend_handler.getCi)
//根据ID获取词详情
router.get('/ci/:id', recommend_handler.getCiById)
//获取曲列表
router.get('/qu', recommend_handler.getQu)
//根据ID获取曲详情
router.get('/qu/:id', recommend_handler.getQuById)

module.exports = router