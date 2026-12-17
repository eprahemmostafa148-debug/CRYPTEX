// =================================
// CRYPTEX - Playfair Cipher
// =================================


// Generate 5x5 Key Matrix
function generatePlayfairMatrix(key) {

    key = key.toUpperCase().replace(/J/g, "I");

    let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
    let used = "";

    for (let char of key + alphabet) {
        if (/[A-Z]/.test(char) && !used.includes(char)) {
            used += char;
        }
    }

    let matrix = [];

    for (let i = 0; i < 5; i++) {
        matrix.push(used.slice(i * 5, i * 5 + 5).split(""));
    }

    return matrix;
}


// Find Letter Position
function findPlayfairPosition(matrix, letter) {

    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            if (matrix[row][col] === letter) {
                return { row, col };
            }
        }
    }

    return null;
}


// Prepare Message into Pairs
function preparePlayfairMessage(message) {

    message = message.toUpperCase()
        .replace(/J/g, "I")
        .replace(/[^A-Z]/g, "");

    let pairs = [];
    let i = 0;

    while (i < message.length) {

        let first = message[i];
        let second = message[i + 1];

        if (!second) {
            pairs.push(first + "X");
            i++;
        }

        else if (first === second) {
            pairs.push(first + "X");
            i++;
        }

        else {
            pairs.push(first + second);
            i += 2;
        }
    }

    return pairs;
}


// Encrypt One Pair
function encryptPlayfairPair(pair, matrix) {

    let first = findPlayfairPosition(matrix, pair[0]);
    let second = findPlayfairPosition(matrix, pair[1]);

    if (first.row === second.row) {
        return matrix[first.row][(first.col + 1) % 5] +
               matrix[second.row][(second.col + 1) % 5];
    }

    else if (first.col === second.col) {
        return matrix[(first.row + 1) % 5][first.col] +
               matrix[(second.row + 1) % 5][second.col];
    }

    else {
        return matrix[first.row][second.col] +
               matrix[second.row][first.col];
    }
}


// Decrypt One Pair
function decryptPlayfairPair(pair, matrix) {

    let first = findPlayfairPosition(matrix, pair[0]);
    let second = findPlayfairPosition(matrix, pair[1]);

    if (first.row === second.row) {
        return matrix[first.row][(first.col + 4) % 5] +
               matrix[second.row][(second.col + 4) % 5];
    }

    else if (first.col === second.col) {
        return matrix[(first.row + 4) % 5][first.col] +
               matrix[(second.row + 4) % 5][second.col];
    }

    else {
        return matrix[first.row][second.col] +
               matrix[second.row][first.col];
    }
}


// Main Playfair Function
function processPlayfairText(message, key, decrypt = false) {

    if (!message.trim() || !key.trim()) {
        return "Please enter both message and keyword.";
    }

    if (!/^[A-Za-z]+$/.test(key)) {
        return "Keyword must contain English letters only.";
    }

    const matrix = generatePlayfairMatrix(key);

    let result = "";

    if (!decrypt) {

        if (!/[A-Za-z]/.test(message)) {
            return "Message must contain English letters.";
        }

        const pairs = preparePlayfairMessage(message);

        for (let pair of pairs) {
            result += encryptPlayfairPair(pair, matrix);
        }

    }

    else {

        const cleanMessage = message.toUpperCase()
            .replace(/J/g, "I")
            .replace(/[^A-Z]/g, "");

        if (!cleanMessage || cleanMessage.length % 2 !== 0) {
            return "Encrypted message must contain an even number of letters.";
        }

        for (let i = 0; i < cleanMessage.length; i += 2) {
            let pair = cleanMessage.slice(i, i + 2);
            result += decryptPlayfairPair(pair, matrix);
        }
    }

    return result;
}


// Encrypt Message
function encryptPlayfair() {

    const message = document.getElementById("playfairInput").value;
    const key = document.getElementById("playfairKey").value;

    document.getElementById("playfairResult").textContent =
        processPlayfairText(message, key, false);
}


// Decrypt Message
function decryptPlayfair() {

    const message = document.getElementById("playfairInput").value;
    const key = document.getElementById("playfairKey").value;

    document.getElementById("playfairResult").textContent =
        processPlayfairText(message, key, true);
}