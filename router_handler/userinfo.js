const db = require('../db/index');
const path = require('path');

// 获取用户基本信息的处理函数
exports.getUserInfo = ((req, res) => {
  // 定义查询用户信息的SQL语句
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

// 更新用户基本信息的处理函数
exports.updateUserInfo = ((req, res) => {
  const updateData = req.body;
  const sql = `update users set ? where id=?`;
  db.query(sql, [updateData, req.user.id], (err, results) => {
    if (err) return res.cc(err);
    if (results.affectedRows !== 1) {
      return res.cc('更新用户信息失败');
    }
    res.send({
      status: 0,
      message: '更新用户信息成功',
      data: {
        id: req.user.id,
        ...updateData
      }
    });
  });
});

// 更换头像
exports.updateAvatar = ((req, res) => {
  // 如果没有文件上传，返回错误
  if (!req.file) {
    return res.cc('请上传头像文件');
  }
  
  // 生成头像路径
  const avatarPath = '/uploads/' + req.file.filename;
  
  // 更新数据库
  const sql = `update users set avatar=? where id=?`;
  db.query(sql, [avatarPath, req.user.id], (err, result) => {
    if (err) return res.cc(err);
    if (result.affectedRows !== 1) return res.cc('更换头像失败');
    
    // 返回完整的头像URL
    const fullAvatarUrl = `http://localhost:3000${avatarPath}`;
    
    res.send({
      status: 0,
      message: '更换头像成功',
      data: {
        avatar: fullAvatarUrl
      }
    });
  });
});