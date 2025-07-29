//导入数据库操作模块
const db = require('../db/index')
const multer = require('multer');
const path = require('path');

// 配置 multer 存储策略（上传到 uploads 目录）
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../uploads')); // 确保 uploads 目录存在
    },
    filename: function (req, file, cb) {
        // 生成唯一文件名（避免覆盖）：时间戳 + 原始文件名
        cb(null, Date.now() + '-' + file.originalFilename);
    }
});

const upload = multer({ storage: storage });

//获取用户基本信息的处理函数
exports.getUserInfo = ((req, res) => {
    //定义查询用户信息的SQL语句
    const sql = `select id,nickname,signature,profession,userIntro,avatar from users where id=?`;
    db.query(sql, req.user.id, (err, results) => {
        if (err) return res.cc(err);
        res.send({
            status: 0,
            message: '获取用户信息成功',
            data: results[0]
        });
    });
});

//更新用户基本信息的处理函数
exports.updateUserInfo = ((req, res) => {
    // 用 upload.single 处理 formData 中的 avatar 文件
    upload.single('avatar')(req, res, function (err) {
        if (err) {
            return res.cc('文件上传失败：' + err.message);
        }

        // 构造更新数据：包含普通字段 + 头像路径
        const updateData = { ...req.body };
        if (req.file) {
            updateData.avatar = '/uploads/' + req.file.filename;
        }
        const sql = `update users set ? where id=?`
        db.query(sql, [updateData, req.user.id], (err, results) => {
            if (err) return res.cc(err);
            if (results.affectedRows !== 1) {
                return res.cc('更新用户信息失败');
            }
            res.send({ 
                status: 0,
                message: '更新用户信息成功',
                // 返回更新后的完整用户信息（需重新查询，因为 update 语句不返回数据）
                data: { ...updateData,id:req.user.id }        
            });
        });
    });
});
