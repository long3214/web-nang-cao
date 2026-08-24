const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data", "users.json");

const data = fs.readFileSync(filePath, "utf8");

console.log(data);