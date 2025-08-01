const fs = require('fs');
const path = require('path');

// Read and parse the JSON file
const filePath = path.join(__dirname, 'sample.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

const decoded = {};

for (const key in data) {
    if (key === 'keys') continue;
    const entry = data[key];
    if (entry.base && entry.value) {
        decoded[key] = parseInt(entry.value, parseInt(entry.base));
    }
}

console.log(decoded);
module.exports = decoded; // Export the decoded object for use in other files