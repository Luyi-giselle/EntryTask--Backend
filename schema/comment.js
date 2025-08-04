const joi = require('joi')
// 定义 评论内容 的验证规则
const content = joi.string().required()
// 定义 文章id 的验证规则
const article_id = joi.number().integer().min(1).required()
//定义 父id 的验证规则
const parent_id = joi.number().integer().min(0).allow(0)

exports.comment_schema = {
    content,
    article_id,
    parent_id,
}


