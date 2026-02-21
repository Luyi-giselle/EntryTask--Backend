const express = require('express');
const app = express();
const path = require('path'); // 添加path模块导入
const joi = require('joi')
const multer = require('multer');
const fs = require('fs');
//配置cors跨域
const cors = require('cors');
app.use(cors({
  origin: ['https://zhuyuxuan.com', 'http://localhost:5173', 'http://127.0.0.1:5173'], 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true // 允许携带凭证（如cookies）
}));

//导入XSS防护中间件
const xss = require('xss');
app.use((req,res,next) => {
  // 对 req.body 中的数据进行 XSS 过滤
  if (req.body) {
    Object.keys(req.body).forEach(key => {
      req.body[key] = xss(req.body[key]);
    });
  }
  // 对 req.query 中的数据进行 XSS 过滤
  if (req.query) {
    Object.keys(req.query).forEach(key => {
      req.query[key] = xss(req.query[key]);
    });
  }
  // 对 req.params 中的数据进行 XSS 过滤
  if (req.params) {
    Object.keys(req.params).forEach(key => {
      req.params[key] = xss(req.params[key]);
    });
  }
  next();
})

//配置安全HTTP头
app.use((req,res,next) => {
  //设置Content-Security-Policy
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none';");
  //设置X-XSS-Protection
  res.setHeader('X-XSS-Protection', '1; mode=block');
  //设置X-Content-Type-Options
  res.setHeader('X-Content-Type-Options', 'nosniff');
  //设置X-Content-Security-Policy
  res.setHeader('X-Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none';");
  next();
})


//配置解析表单数据的中间件
app.use(express.urlencoded({ extended: false }));
//在路由之前，封装钻 res.cc 函数
app.use((req, res, next) => {
    //status默认值为1，表示失败情况
    //err的值，可能是错误对象，也可能是字符串
    res.cc = (err, status = 1) => {
        res.send({
            status,
            message: err instanceof Error ? err.message : err
        })
    }
    next()
})
// 在路由之前配置解析Token的中间件
const expressJWT = require('express-jwt')
const config = require('./config')
app.use(expressJWT({
    secret: config.jwtSecretKey
}).unless({
    path: [/^\/api/, /^\/uploads/]
}))
app.use(express.json());
const authRouter = require('./router/auth');
app.use('/api', authRouter);
//导入并使用用户路由模块
const userinfoRouter = require('./router/userinfo')
app.use('/my', userinfoRouter)
//导入并使用文章分类路由模块
const publishRouter = require('./router/publish')
app.use('/my', publishRouter)
//导入并使用推荐路由模块
const recommendRouter = require('./router/recommend')
app.use('/api/recommend', recommendRouter)
//导入并使用评论路由模块
const commentRouter = require('./router/comment')
// 发表评论需要登录
app.use('/my/comment', commentRouter)
// 获取评论列表不需要登录
app.use('/api/comment', commentRouter)
//导入搜索路由模块
const searchRouter = require('./router/search')
app.use('/api/search', searchRouter)
//配置静态文件服务
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
//错误中间件
app.use((err, req, res, next) => {
    //验证失败导致的错误
    if (err instanceof joi.ValidationError) return res.cc(err)
    //身份认证失败后的错误
    if (err.name === 'UnauthorizedError') return res.cc('身份认证失败!')
    res.cc(err)
})
// 配置文件上传存储
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    // 确保uploads目录存在
    const uploadsDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir);
    }
    cb(null, uploadsDir);
  },
  filename: function(req, file, cb) {
    // 生成唯一文件名：时间戳 + 随机数 + 文件扩展名
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});
// 创建文件上传中间件
const upload = multer({ storage: storage });
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});