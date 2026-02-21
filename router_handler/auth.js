//导入数据库操作模块
const db = require('../db/index')

//导入bcryptjs模块
const bcrypt = require('bcryptjs')

//导入jsonwebtoken模块
const jwt = require('jsonwebtoken')

//导入全局的配置文件
const config = require('../config')

//注册新用户处理函数
exports.register = (req, res) => {
    const userinfo = req.body //获取客户端提交的用户信息
    if(!userinfo.username || !userinfo.password) {
        return res.status(200).send({
            status:1,
            message:'用户名或密码不能为空'
        })
    }

    // 查询用户名是否被占用
    const sqlStr = 'SELECT * FROM `users` WHERE username = ?'
    db.query(sqlStr, [userinfo.username], (err, results) => {
        if(err) {
            return res.status(500).send({
                status:1,
                message:err.message
            })
        }
        if(results.length > 0) {
            return res.status(200).send({
                status:1,
                message:'用户名已存在'
            })
        }
        // 只有用户名未被占用时才加密密码并插入新用户
        const hashedPassword = bcrypt.hashSync(userinfo.password, 10)

        // 插入新用户
        const sql = 'INSERT INTO `users` SET ?'
        db.query(sql, {username: userinfo.username, password: hashedPassword,nickname:userinfo.username,signature:'',profession:'',userIntro:''}, (err, results) => {
            if(err) {
                return res.status(500).send({ 
                    status: 1, 
                    message: err.message 
                })
            }
            if(results.affectedRows !== 1) {
                return res.status(200).send({ 
                    status: 1, 
                    message: '注册失败' 
                })
            }
            res.status(200).send({
                status: 0,
                message: '注册成功'
            })
        })
    })
}

//登录处理函数
exports.login = (req, res) => {
    const userinfo = req.body
    const sql = 'SELECT * FROM `users` WHERE username = ?'
    db.query(sql, [userinfo.username], (err, results) => {
        if(err) {
            return res.status(500).send({ status: 1, message: err.message })
        }
        if(results.length !== 1) {
            return res.status(200).send({ status: 1, message: '登录失败，用户不存在' })
        }
        const compareResult = bcrypt.compareSync(userinfo.password, results[0].password)
        if(!compareResult) {
            return res.status(200).send({ status: 1, message: '登录失败，密码错误' })
        }
        //生成token字符串
        const user = { id: results[0].id, username: results[0].username }
        //对用户信息进行加密
        const tokenStr = jwt.sign(user,config.jwtSecretKey,{
            expiresIn:'10h',
        })
        res.status(200).send({
            status: 0,
            message: '登录成功',
            token: tokenStr
        })
    })
}

//刷新token
exports.refreshToken = (req, res) => {
    const oldToken = req.body.oldToken;
    if (!oldToken) {
        return res.status(200).send({ status: 1, message: 'Token不能为空' });
    }
    try {
        // 验证过期Token但忽略过期检查
        const decoded = jwt.verify(oldToken, config.jwtSecretKey, { ignoreExpiration: true });
        // 生成新Token
        const newToken = jwt.sign({ id: decoded.id, username: decoded.username },
            config.jwtSecretKey, { expiresIn: '10h' });
        res.status(200).send({ status: 0, token: newToken });
    } catch (err) {
        console.error('Token验证失败:', err.message);
        res.status(200).send({
            status: 1,
            message: '无效的Token',
            error: err.message.replace('jwt expired', 'Token已过期') || 'Token无效',
            // 提供详细错误信息，方便调试
            debugInfo: err.message
        });
    }
}
