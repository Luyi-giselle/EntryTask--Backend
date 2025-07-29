//导入定义验证规则的包
const joi = require('joi')
//定义文章标题、内容、状态、分类Id、发布时间、删除状态、作者Id的验证规则
const title = joi.string().required()
const content = joi.string().required()

exports.publish_schema = {
    body:{
        title,
        content,
    }
}