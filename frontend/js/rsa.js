// =================================
// CRYPTEX - RSA Algorithm
// RSA-OAEP with SHA-256
// =================================

let rsaPublicKey = null;
let rsaPrivateKey = null;

// Generate RSA public and private keys
async function generateRSAKeys() {
    const result = document.getElementById("rsaResult");

    try {
        result.textContent = "Generating RSA keys...";

        const keyPair = await crypto.subtle.generateKey(
            {
                name: "RSA-OAEP",
                modulusLength: 2048,
                publicExponent: new Uint8Array([1, 0, 1]),
                hash: "SHA-256"
            },
            true,
            ["encrypt", "decrypt"]
        );

        rsaPublicKey = keyPair.publicKey;
        rsaPrivateKey = keyPair.privateKey;

        const publicExport = await crypto.subtle.exportKey(
            "spki",
            rsaPublicKey
        );

        const privateExport = await crypto.subtle.exportKey(
            "pkcs8",
            rsaPrivateKey
        );

        document.getElementById("rsaPublicKey").value =
            await formatPEM(publicExport, "PUBLIC KEY");

        document.getElementById("rsaPrivateKey").value =
            await formatPEM(privateExport, "PRIVATE KEY");

        result.textContent = "RSA keys generated successfully!";

    } catch (error) {
        result.textContent = "Key generation failed: " + error.message;
    }
}

// Convert exported key to PEM format
async function formatPEM(keyData, label) {
    const bytes = new Uint8Array(keyData);

    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    const base64 = btoa(binary);

    const lines = base64.match(/.{1,64}/g).join("\n");

    return `-----BEGIN ${label}-----\n${lines}\n-----END ${label}-----`;
}

// Encrypt message using public key
async function encryptRSA() {
    const result = document.getElementById("rsaResult");

    try {
        const message = document.getElementById("rsaInput").value;

        if (!rsaPublicKey) {
            throw new Error("Please generate RSA keys first.");
        }

        if (!message) {
            throw new Error("Please enter a message first.");
        }

        const encodedMessage = new TextEncoder().encode(message);

        if (encodedMessage.length > 190) {
            throw new Error("Message is too long. Maximum length is 190 UTF-8 bytes.");
        }

        const encrypted = await crypto.subtle.encrypt(
            {
                name: "RSA-OAEP"
            },
            rsaPublicKey,
            encodedMessage
        );

        const bytes = new Uint8Array(encrypted);

        let binary = "";

        bytes.forEach(byte => {
            binary += String.fromCharCode(byte);
        });

        result.textContent = "Encrypted Text: " + btoa(binary);

    } catch (error) {
        result.textContent = "Encryption failed: " + error.message;
    }
}

// Decrypt message using private key
async function decryptRSA() {
    const result = document.getElementById("rsaResult");

    try {
        const input = document.getElementById("rsaInput").value.trim();

        if (!rsaPrivateKey) {
            throw new Error("Please generate RSA keys first.");
        }

        if (!input) {
            throw new Error("Please enter encrypted text first.");
        }

        let binary;

        try {
            binary = atob(input);
        } catch {
            throw new Error("Invalid encrypted text.");
        }

        const encryptedBytes = Uint8Array.from(
            binary,
            character => character.charCodeAt(0)
        );

        const decrypted = await crypto.subtle.decrypt(
            {
                name: "RSA-OAEP"
            },
            rsaPrivateKey,
            encryptedBytes
        );

        const decodedMessage = new TextDecoder().decode(decrypted);

        result.textContent = "Decrypted Text: " + decodedMessage;

    } catch (error) {
        result.textContent = "Decryption failed. Check the key and encrypted text.";
    }
}
// =================================
// CRYPTEX - RSA Workspace Functions
// =================================

// Encrypt using generated public key
async function processRSAEncrypt(message) {

    if (!rsaPublicKey || !rsaPrivateKey) {
        throw new Error("Please generate RSA keys first.");
    }

    if (!message) {
        throw new Error("Please enter a message first.");
    }

    const encodedMessage = new TextEncoder().encode(message);

    if (encodedMessage.length > 190) {
        throw new Error(
            "Message is too long. Maximum length is 190 UTF-8 bytes."
        );
    }

    const encrypted = await crypto.subtle.encrypt(
        {
            name: "RSA-OAEP"
        },
        rsaPublicKey,
        encodedMessage
    );

    return bytesToBase64(new Uint8Array(encrypted));
}


// Decrypt using generated private key
async function processRSADecrypt(message) {

    if (!rsaPrivateKey) {
        throw new Error("Please generate RSA keys first.");
    }

    if (!message.trim()) {
        throw new Error("Please enter encrypted text first.");
    }

    let encryptedBytes;

    try {
        encryptedBytes = base64ToBytes(message.trim());
    } catch {
        throw new Error("Invalid encrypted text.");
    }

    try {

        const decrypted = await crypto.subtle.decrypt(
            {
                name: "RSA-OAEP"
            },
            rsaPrivateKey,
            encryptedBytes
        );

        return new TextDecoder().decode(decrypted);

    } catch {
        throw new Error(
            "Decryption failed. Check the key and encrypted text."
        );
    }
}