const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "database-1.cjsyem86usmh.ap-south-1.rds.amazonaws.com",
  user: "admin",
  password: "Arun2026",
  database: "carapp"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

module.exports = db;

