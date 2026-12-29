const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "sample.txt");

// 1. Write file (synchronous)
fs.writeFileSync(filePath, "Experiment 02: File Handling in Node.js\n", "utf8");
console.log("1. File created and written.");

// 2. Append content
fs.appendFileSync(filePath, "Appended line: ECE FSD Workshop-I\n", "utf8");
console.log("2. Content appended.");

// 3. Read file
const content = fs.readFileSync(filePath, "utf8");
console.log("3. File content:\n" + content);

// 4. Delete temporary file
fs.unlinkSync(filePath);
console.log("4. Temporary file deleted.");