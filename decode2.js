
const fs = require('fs');
const path = require('path');

// Read and parse the JSON file
const filePath = path.join(__dirname, 'sample2.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

const xyPairs = [];

for (const key in data) {
    if (key === 'keys') continue;
    const entry = data[key];
    if (entry.base && entry.value) {
        function baseToBigInt(str, base) {
            const digits = str.toLowerCase();
            const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
            let result = 0n;
            for (let i = 0; i < digits.length; i++) {
                const value = chars.indexOf(digits[i]);
                if (value < 0 || value >= base) {
                    throw new Error(`Invalid digit '${digits[i]}' for base ${base}`);
                }
                result = result * BigInt(base) + BigInt(value);
            }
            return result;
        }
        const base = parseInt(entry.base);
        const y = baseToBigInt(entry.value, base);
        xyPairs.push({ x: Number(key), y });
    }
}

console.log(xyPairs);
module.exports = xyPairs;
