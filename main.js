
const decoded = require('./decode1.js');
const xyPairs = require('./decode2.js');
const x = Object.keys(decoded).map(Number);
const y = Object.values(decoded);

function lagrangeAtZero(x, y) {
    let result = 0;
    const n = x.length;
    for (let i = 0; i < n; i++) {
        let term = y[i];
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                term *= (0 - x[j]) / (x[i] - x[j]);
            }
        }
        result += term;
    }
    return Math.round(result);
}

const constant = lagrangeAtZero(x, y);
console.log('Test case 1:', constant);

function gcd(a, b) {
    while (b !== 0n) {
        [a, b] = [b, a % b];
    }
    return a < 0n ? -a : a;
}

function simplifyFrac(frac) {
    const d = gcd(frac.n, frac.d);
    return { n: frac.n / d, d: frac.d / d };
}

function addFrac(a, b) {
    return simplifyFrac({ n: a.n * b.d + b.n * a.d, d: a.d * b.d });
}

function mulFrac(a, b) {
    return simplifyFrac({ n: a.n * b.n, d: a.d * b.d });
}

function divFrac(a, b) {
    return simplifyFrac({ n: a.n * b.d, d: a.d * b.n });
}

function lagrangeAtZeroRational(pairs) {
    let result = { n: 0n, d: 1n };
    const n = pairs.length;
    for (let i = 0; i < n; i++) {
        let term = { n: pairs[i].y, d: 1n };
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                term = mulFrac(term, { n: BigInt(-pairs[j].x), d: BigInt(pairs[i].x - pairs[j].x) });
            }
        }
        result = addFrac(result, term);
    }
    if (result.n % result.d !== 0n) {
        throw new Error('Result is not an integer!');
    }
    return result.n / result.d;
}

const constant2 = lagrangeAtZeroRational(xyPairs);
console.log('Test case 2:', constant2.toString());