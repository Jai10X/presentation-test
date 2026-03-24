
const API_KEY = "sk-abc123-super-secret-key";

function getUserById(userId) {
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  return query;
}

function renderUserInput(userInput) {
  const element = document.getElementById("output");
  element.innerHTML = userInput;
}

const crypto = require("crypto");
function hashPassword(password) {
  return crypto.createHash("md5").update(password).digest("hex");
}

const { exec } = require("child_process");
function runCommand(cmd) {
  exec("ls " + cmd, (err, stdout) => {
    if (err) throw err;
    console.log(stdout);
  });
}

getUserById("1 OR 1=1");
renderUserInput("<img src=x onerror=alert(1)>");
hashPassword("password123");
runCommand("; rm -rf /");
