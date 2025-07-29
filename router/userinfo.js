const express = require('express')
const router = express.Router()

// 导入路由处理函数模块
const userinfo_handler = require('../router_handler/userinfo')
const expressJoi = require('@escook/express-joi')
const { update_userinfo_schema } = require('../schema/auth')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

// 配置文件上传存储
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // 确保uploads目录存在
        const uploadsDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir);
        }
        cb(null, uploadsDir)
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname))
    }
})

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
});

// 获取用户的基本信息
router.get('/userinfo', userinfo_handler.getUserInfo)

// 更新用户的基本信息，支持头像上传
router.post('/userinfo', upload.single('avatar'), expressJoi(update_userinfo_schema), userinfo_handler.updateUserInfo)

module.exports = router;
  