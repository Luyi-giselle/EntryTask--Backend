const mysql = require('mysql2')

const db = mysql.createPool({
    host:'127.0.0.1',
    user:'root',
    password:'123456',
    database:'entrytask'
})

db.getConnection((err, connection) => {
    if (err) {
      console.error('数据库连接失败:', err);
    } else {
      console.log('数据库连接成功');
      connection.release();
    }
  });

module.exports = db