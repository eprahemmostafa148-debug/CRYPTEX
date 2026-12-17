// =================================
// CRYPTEX - Caesar Cipher
// =================================

// Main Caesar Function
function processCaesarText(message, shift, decrypt = false) {

    if (!message.trim()) {
        return "Please enter a message first.";
    }

    if (!Number.isInteger(shift) || shift < 0 || shift > 25) {
        return "Shift value must be between 0 and 25.";
    }

    let result = "";

    for (let i = 0; i < message.length; i++) {

        let char = message[i];

        if (char >= "A" && char <= "Z") {

            let code = char.charCodeAt(0);
            let value = decrypt
                ? ((code - 65 - shift + 26) % 26) + 65
                : ((code - 65 + shift) % 26) + 65;

            result += String.fromCharCode(value);

        }

        else if (char >= "a" && char <= "z") {

            let code = char.charCodeAt(0);
            let value = decrypt
                ? ((code - 97 - shift + 26) % 26) + 97
                : ((code - 97 + shift) % 26) + 97;

            result += String.fromCharCode(value);

        }

        else {
            result += char;
        }
    }

    return result;
}


// Encrypt Message
function encryptCaesar() {

    const message = document.getElementById("caesarInput").value;
    const shift = Number(document.getElementById("caesarShift").value);

    document.getElementById("caesarResult").textContent =
        processCaesarText(message, shift, false);
}


// Decrypt Message
function decryptCaesar() {

    const message = document.getElementById("caesarInput").value;
    const shift = Number(document.getElementById("caesarShift").value);

    document.getElementById("caesarResult").textContent =
        processCaesarText(message, shift, true);
}