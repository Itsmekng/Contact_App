import mysql from 'mysql2';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: process.env.DB_NAME
});

export default pool.promise();