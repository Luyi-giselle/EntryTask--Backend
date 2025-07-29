const db = require('../db/index')
//获取诗人列表
exports.getRecommend = (req,res) => {
    const sql = 'select * from poet '
    db.query(sql,(err,results) => {
        if(err) return res.cc(err)
        res.send({
            state:0,
            message:'获取诗人列表成功',
            data:results
        })
    })
}

//获取诗派列表
exports.getFaction = (req,res) => {
    const sql = 'select * from faction '
    db.query(sql,(err,results) => {
        if(err) return res.cc(err)
        res.send({
            state:0,
            message:'获取诗派列表成功',
            data:results
        })
    })
}

//获取朝代列表
exports.getDynasty = (req,res) => {
    const sql = 'select * from dynasty '
    db.query(sql,(err,results) => {
        if(err) return res.cc(err)
        res.send({
            state:0,
            message:'获取朝代列表成功',
            data:results
        })
    })
}

//获取诗列表
exports.getPoem = (req,res) => {
    const sql = 'select * from poem '
    db.query(sql,(err,results) => {
        if(err) return res.cc(err)
        res.send({
            state:0,
            message:'获取诗列表成功',
            data:results
        })
    })
}

// 根据ID获取诗歌详情
exports.getPoemById = (req, res) => {
    const sql = 'select * from poem where id = ?'
    db.query(sql, req.params.id, (err, results) => {
        if (err) return res.cc(err)
        if (results.length === 0) return res.cc('未找到该诗歌')
        res.send({
            state: 0,
            message: '获取诗歌详情成功',
            data: results[0]
        })
    })
}

//获取词列表
exports.getCi = (req,res) => {
    const sql = 'select * from ci '
    db.query(sql,(err,results) => {
        if(err) return res.cc(err)
        res.send({
            state:0,
            message:'获取词列表成功',
            data:results
        })
    })
}

// 根据ID获取词详情
exports.getCiById = (req, res) => {
    const sql = 'select * from ci where id = ?'
    db.query(sql, req.params.id, (err, results) => {
        if (err) return res.cc(err)
        if (results.length === 0) return res.cc('未找到该词')
        res.send({
            state: 0,
            message: '获取词详情成功',
            data: results[0]
        })
    })
}


//获取曲列表
exports.getQu = (req,res) => {
    const sql = 'select * from qu '
    db.query(sql,(err,results) => {
        if(err) return res.cc(err)
        res.send({
            state:0,
            message:'获取曲列表成功',
            data:results
        })
    })
}

// 根据ID获取曲详情
exports.getQuById = (req, res) => {
    const sql = 'select * from qu where id = ?'
    db.query(sql, req.params.id, (err, results) => {
        if (err) return res.cc(err)
        if (results.length === 0) return res.cc('未找到该曲')
        res.send({
            state: 0,
            message: '获取曲详情成功',
            data: results[0]
        })
    })
}


