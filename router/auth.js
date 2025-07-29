const express = require('express');
const router = express.Router();

//导入用户路由处理函数对应的模块
const userHandler = require('../router_handler/auth')

//导入验证数据的中间件
const expressJoi = require('@escook/express-joi');

//导入需要的验证规则对象
const {reg_login_schema} = require('../schema/auth')

router.post('/register', expressJoi(reg_login_schema), userHandler.register)

router.post('/login', expressJoi(reg_login_schema), userHandler.login)

//刷新token
router.post('/refresh', userHandler.refreshToken)


module.exports = router;