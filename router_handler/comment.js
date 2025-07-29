const db = require('../db/index')
// 发表评论
exports.addComment = (req,res) => {
    const { content, article_id, parent_id = 0 } = req.body
    const user_id = req.user.id
    const sql = 'INSERT INTO comment SET ?'
    db.query(sql, {
        content,
        article_id,
        user_id,
        parent_id
    }, (err, results) => {
        if (err) return res.cc(err)
        if (results.affectedRows !== 1) {
            return res.cc('发表评论失败')
        }
        res.cc('发表评论成功', 0, {
            comment_id: results.insertId,
            content,
            article_id,
            user_id,
            parent_id
        })
    })
}
// 获取评论列表
exports.getCommentList = (req,res) => {
    const sql = `
        SELECT 
            c.id, c.content, c.user_id, u.username, c.parent_id, 
            c.article_id, a.title AS article_title,
            p.content AS parent_content, p.user_id AS parent_user_id
        FROM comment c
        LEFT JOIN users u ON c.user_id = u.id
        LEFT JOIN articles a ON c.article_id = a.id
        LEFT JOIN comment p ON c.parent_id = p.id
        ORDER BY c.id ASC
    `;
    db.query(sql, (err, results) => {
        if (err) return res.cc(err);
        res.send({
            status: 0,
            message: '获取所有评论成功',
            data: results
        });
    });
}

