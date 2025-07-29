const db = require('../db/index')
//发布文章的处理函数
exports.publish = (req,res) => {
    const { title,content } = req.body
    const author_id = req.user.id
    if(!title || !content) {
        return res.send({
            status:1,
            message:'请输入文章标题、内容'
        })
    }
    const sql = 'insert into articles set ?'
    db.query(sql,{
        title,
        content,
        author_id,
        pub_date:new Date()
    },(err,results) => {
        if(err) return res.send({
            status:1,
            message:err.message,
        })
        if(results.affectedRows !== 1) {
            return res.send({
                status:1,
                message:'发布文章失败',
            })
        }
        res.send({
            status:0,
            message:'发布文章成功'
        })  
    })

}