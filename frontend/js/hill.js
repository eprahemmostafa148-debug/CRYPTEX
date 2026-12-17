// =================================
// CRYPTEX - Hill Cipher
// =================================


// Keep numbers inside the range 0 to 25
function mod26(number) {
    return ((number % 26) + 26) % 26;
}


// Calculate Greatest Common Divisor
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }

    return Math.abs(a);
}


// Find modular multiplicative inverse
function modularInverse(number) {
    for (let i = 1; i < 26; i++) {
        if (mod26(number * i) === 1) {
            return i;
        }
    }

    return null;
}


// Validate and build Hill key matrix
function validateHillKey(a, b, c, d) {

    const values = [a, b, c, d];

    if (values.some(value =>
        !Number.isInteger(value) || value < 0 || value > 25
    )) {
        throw new Error("Enter valid key numbers between 0 and 25.");
    }

    const determinant = mod26(a * d - b * c);

    if (gcd(determinant, 26) !== 1) {
        throw new Error("Invalid key matrix. Its determinant must be coprime with 26.");
    }

    return [[a, b], [c, d]];
}


// Get key matrix from the HTML inputs
function getHillKey() {

    const a = Number(document.getElementById("hillA").value);
    const b = Number(document.getElementById("hillB").value);
    const c = Number(document.getElementById("hillC").value);
    const d = Number(document.getElementById("hillD").value);

    return validateHillKey(a, b, c, d);
}


// Encrypt one pair of letters
function encryptHillPair(x, y, key) {

    const first = mod26(key[0][0] * x + key[0][1] * y);
    const second = mod26(key[1][0] * x + key[1][1] * y);

    return String.fromCharCode(first + 65) +
           String.fromCharCode(second + 65);
}


// Build the inverse key matrix
function getInverseKey(key) {

    const a = key[0][0];
    const b = key[0][1];
    const c = key[1][0];
    const d = key[1][1];

    const determinant = mod26(a * d - b * c);
    const inverseDeterminant = modularInverse(determinant);

    return [
        [
            mod26(inverseDeterminant * d),
            mod26(inverseDeterminant * -b)
        ],
        [
            mod26(inverseDeterminant * -c),
            mod26(inverseDeterminant * a)
        ]
    ];
}


// Main Hill Function
function processHillText(message, key, decrypt = false) {

    message = message.toUpperCase().replace(/[^A-Z]/g, "");

    if (!message) {
        throw new Error("Please enter a message first.");
    }

    if (decrypt && message.length % 2 !== 0) {
        throw new Error("Ciphertext length must be even.");
    }

    if (!decrypt && message.length % 2 !== 0) {
        message += "X";
    }

    if (decrypt) {
        key = getInverseKey(key);
    }

    let result = "";

    for (let i = 0; i < message.length; i += 2) {

        const x = message.charCodeAt(i) - 65;
        const y = message.charCodeAt(i + 1) - 65;

        result += encryptHillPair(x, y, key);
    }

    return result;
}


// Encrypt message
function encryptHill() {

    const input = document.getElementById("hillInput").value;
    const result = document.getElementById("hillResult");

    try {
        const key = getHillKey();
        const encrypted = processHillText(input, key, false);

        result.textContent = "Encrypted Text: " + encrypted;

    } catch (error) {
        result.textContent = error.message;
    }
}


// Decrypt message
function decryptHill() {

    const input = document.getElementById("hillInput").value;
    const result = document.getElementById("hillResult");

    try {
        const key = getHillKey();
        const decrypted = processHillText(input, key, true);

        result.textContent = "Decrypted Text: " + decrypted;

    } catch (error) {
        result.textContent = error.message;
    }
}