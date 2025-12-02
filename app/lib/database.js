import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  port: '3307',
  database: 'db_auth_cerypedia',
  password: 'abielyusuf10',
});

export default connection;