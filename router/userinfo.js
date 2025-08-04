const express = require('express');
const router = express.Router();
// 导入路由处理函数模块
const userinfo_handler = require('../router_handler/userinfo');
const expressJoi = require('@escook/express-joi');
const { update_userinfo_schema, updateAvatar_schema } = require('../schema/auth');
// 导入multer上传中间件
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 配置文件上传存储
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const uploadsDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir);
    }
    cb(null, uploadsDir);
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// 获取用户的基本信息
router.get('/userinfo', userinfo_handler.getUserInfo);

// 更新用户的基本信息，支持头像上传
router.post('/userinfo', expressJoi(update_userinfo_schema), userinfo_handler.updateUserInfo);

// 更换头像
router.post('/update/avatar', upload.single('avatar'), expressJoi(updateAvatar_schema), userinfo_handler.updateAvatar);

module.exports = router;
  