const db = require('../db/index')
const xss = require('xss')

exports.search = ((req,res) => {
    const { q = '', type = 'all' } = req.query;
    const keyword = `%${xss(q)}%`;

    // 构建SQL
    const sqls = [];

    if (type === 'all' || type === 'poem') {
        sqls.push({
            key: 'poem',
            sql: 'SELECT title, author, dynasty, content, appreciation FROM poem WHERE title LIKE ? OR content LIKE ? OR author LIKE ?',
            params: [keyword, keyword, keyword]
        });
    }
    if (type === 'all' || type === 'ci') {
        sqls.push({
            key: 'ci',
            sql: 'SELECT title, author, dynasty, content, appreciation FROM ci WHERE title LIKE ? OR content LIKE ? OR author LIKE ?',
            params: [keyword, keyword, keyword]
        });
    }
    if (type === 'all' || type === 'qu') {
        sqls.push({
            key: 'qu',
            sql: 'SELECT title, author, dynasty, content, appreciation FROM qu WHERE title LIKE ? OR content LIKE ? OR author LIKE ?',
            params: [keyword, keyword, keyword]
        });
    }
    if (type === 'all' || type === 'poet') {
        sqls.push({
            key: 'poet',
            sql: 'SELECT poetName, dynastyName, factionName, intro, works FROM poet WHERE poetName LIKE ? OR intro LIKE ? OR works LIKE ? OR dynastyName LIKE ? OR factionName LIKE ?',
            params: [keyword, keyword, keyword, keyword, keyword]
        });
    }
    if (type === 'all' || type === 'faction') {
        sqls.push({
            key: 'faction',
            sql: 'SELECT factionName, potes, factionIntro FROM faction WHERE factionName LIKE ? OR potes LIKE ? OR factionIntro LIKE ?',
            params: [keyword, keyword, keyword]
        });
    }
    if (type === 'all' || type === 'dynasty') {
        sqls.push({
            key: 'dynasty',
            sql: 'SELECT dynastyName, startYear, endYear, historyDesc FROM dynasty WHERE dynastyName LIKE ? OR historyDesc LIKE ?',
            params: [keyword, keyword]
        });
    }
    // 并行执行所有SQL
    const results = {};
    let finished = 0;
    if (sqls.length === 0) return res.send({ status: 1, message: '无效的type参数' });

    sqls.forEach(item => {
        db.query(item.sql, item.params, (err, rows) => {
            finished++;
            if (err) {
                results[item.key] = { error: err.message };
            } else {
                results[item.key] = rows;
            }
            if (finished === sqls.length) {
                res.send({
                    status: 0,
                    message: '搜索成功',
                    data: results
                });
            }
        });
    });
});
