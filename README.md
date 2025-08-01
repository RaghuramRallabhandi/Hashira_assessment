# Hashira Assessment : Finding Constant term using SSS algorithm and Lagrange's interpolation

## Overview
This project decodes values stored in various bases from JSON files, reconstructs the Lagrange interpolation polynomial from the decoded (x, y) pairs, and computes the constant term (value at x = 0) using exact rational arithmetic for large numbers.

## Files
- `sample.json` / `sample2.json`: Input files containing key-value pairs with numbers encoded in different bases.
- `decode1.js`: Decodes values from `sample.json` into decimal (x, y) pairs.
- `decode2.js`: Decodes values from `sample2.json` into decimal (x, y) pairs, supporting large numbers and all bases up to 36.
- `main.js`: Reconstructs the Lagrange interpolation polynomial from the decoded pairs and computes the constant term for both test cases, using rational arithmetic for accuracy.

## How It Works
1. **Decoding**: Each JSON file contains entries with a `base` and `value`. The decoders convert these to decimal using a custom parser (for large numbers and non-decimal bases).
2. **Lagrange Interpolation**: The decoded (x, y) pairs are used to reconstruct the unique polynomial passing through all points. The code computes the constant term (value at x = 0) using:
   - Standard arithmetic for small numbers.
   - Rational arithmetic (fractions with BigInt) for large numbers to avoid precision loss.

## Usage
1. Place your input files (`sample.json`, `sample2.json`) in the project directory.
2. Run the decoders to generate (x, y) pairs:
   ```sh
   node decode1.js
   node decode2.js
   ```
3. Run the main script to compute the constant terms:
   ```sh
   node main.js
   ```
   The output will display the constant term for each test case.

## Example Output
```
Test case 1: 3
Test case 2: 79836264049581
```

## Notes
- The code uses BigInt and rational arithmetic to ensure exact results for large numbers and non-integer intermediate values.
- The custom base-to-BigInt parser in `decode2.js` supports all bases up to 36 and handles both digits and letters.

## Requirements
- Node.js v10+ (for BigInt support)

