const db = require('../db/index')
const xss = require('xss')
// 发表评论
exports.addComment = (req,res) => {
    const { content, article_id, parent_id = 0,article_type } = req.body
    //过滤用户输入的内容
    const sanitizedContent = xss(content);
    const user_id = req.user.id
    const sql = 'INSERT INTO comment SET ?'
    db.query(sql, {
        content: sanitizedContent,//使用过滤后的内容
        article_id,
        user_id,
        parent_id,
        article_type
    }, (err, results) => {
        if (err) return res.cc(err)
        if (results.affectedRows !== 1) {
            return res.cc('发表评论失败')
        }
        res.cc('发表评论成功', 0, {
            comment_id: results.insertId,
            content: sanitizedContent,//使用过滤后的内容
            article_id,
            user_id,
            parent_id,
            article_type
        })
    })
}
// 获取评论列表
exports.getCommentList = (req,res) => {
    const { article_id,article_type } = req.query;
    const sql = `
        SELECT c.*, u.nickname 
        FROM comment c
        LEFT JOIN users u ON c.user_id = u.id
        WHERE c.article_id = ? AND c.article_type = ?
        ORDER BY c.id ASC
    `;
    db.query(sql, [article_id, article_type], (err, results) => {
    if (err) return res.cc(err);
    res.send({
      status: 0,
      message: '获取评论成功',
      data: results
    });
  });
}

