const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "mysql",
  user: "user",
  password: "password",
  database: "mydb"
});

function connectWithRetry() {
  db.connect((err) => {
    if (err) {
      console.log("⏳ MySQL not ready, retrying...");
      setTimeout(connectWithRetry, 3000); // retry après 3s
    } else {
      console.log("MySQL connected ✅");
    }
  });
}

connectWithRetry();

module.exports = db;