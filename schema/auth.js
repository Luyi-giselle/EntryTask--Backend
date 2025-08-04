const joi = require('joi');
const username = joi.string().alphanum().min(1).max(10).required();
const password = joi.string().pattern(/^[\S]{6,12}$/).required();
const id = joi.number().integer().min(1).required();
const nickname = joi.string().required();
const signature = joi.string().required();
const profession = joi.string().required();
const userIntro = joi.string().required();
// 修改avatar验证规则，允许文件上传
const avatar = joi.string().allow('').optional();
//定义验证注册和登录表单数据的规则对象
exports.reg_login_schema = {
    body:{
        username,
        password
    }
}

exports.update_userinfo_schema = {
    body:{
        id,
        nickname,
        signature,
        profession,
        userIntro,
        avatar
    }
}

exports.updateAvatar_schema = {
    body:{
        // 对于文件上传，我们不需要验证body中的avatar字段
        // 因为文件会通过multer中间件处理
    }
};
