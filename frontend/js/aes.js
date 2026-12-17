// =================================
// CRYPTEX - AES-128 Encryption
// AES-GCM using Web Crypto API
// =================================

const encoder = new TextEncoder();
const decoder = new TextDecoder();

// Convert bytes to Base64
function bytesToBase64(bytes) {
    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary);
}

// Convert Base64 to bytes
function base64ToBytes(base64) {
    const binary = atob(base64);

    return Uint8Array.from(
        binary,
        character => character.charCodeAt(0)
    );
}

// Generate AES encryption key
async function generateAESKey(keyText) {
    const keyBytes = encoder.encode(keyText);

    if (keyBytes.length !== 16) {
        throw new Error("AES-128 requires a key of exactly 16 ASCII characters.");
    }

    return await crypto.subtle.importKey(
        "raw",
        keyBytes,
        {
            name: "AES-GCM"
        },
        false,
        ["encrypt", "decrypt"]
    );
}

// Encrypt message
async function encryptAES() {
    const result = document.getElementById("aesResult");

    try {
        const message = document.getElementById("aesInput").value;
        const keyText = document.getElementById("aesKey").value;

        if (!message) {
            throw new Error("Please enter a message first.");
        }

        const key = await generateAESKey(keyText);

        const iv = crypto.getRandomValues(new Uint8Array(12));

        const encrypted = await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            key,
            encoder.encode(message)
        );

        const encryptedBytes = new Uint8Array(encrypted);

        const combined = new Uint8Array(
            iv.length + encryptedBytes.length
        );

        combined.set(iv);
        combined.set(encryptedBytes, iv.length);

        result.textContent =
            "Encrypted Text: " + bytesToBase64(combined);

    } catch (error) {
        result.textContent = error.message;
    }
}

// Decrypt message
async function decryptAES() {
    const result = document.getElementById("aesResult");

    try {
        const input = document.getElementById("aesInput").value.trim();
        const keyText = document.getElementById("aesKey").value;

        if (!input) {
            throw new Error("Please enter encrypted text first.");
        }

        const key = await generateAESKey(keyText);

        const combined = base64ToBytes(input);

        if (combined.length <= 12) {
            throw new Error("Invalid encrypted data.");
        }

        const iv = combined.slice(0, 12);
        const encrypted = combined.slice(12);

        const decrypted = await crypto.subtle.decrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            key,
            encrypted
        );

        result.textContent =
            "Decrypted Text: " + decoder.decode(decrypted);

    } catch (error) {
        result.textContent =
            "Decryption failed. Check the key and encrypted text.";
    }
}
// =================================
// CRYPTEX - AES Workspace Function
// =================================

async function processAESText(message, keyText, decrypt = false) {

    if (!message.trim()) {
        throw new Error(
            decrypt
                ? "Please enter encrypted text first."
                : "Please enter a message first."
        );
    }

    const key = await generateAESKey(keyText);

    if (!decrypt) {

        const iv = crypto.getRandomValues(new Uint8Array(12));

        const encrypted = await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            key,
            encoder.encode(message)
        );

        const encryptedBytes = new Uint8Array(encrypted);

        const combined = new Uint8Array(
            iv.length + encryptedBytes.length
        );

        combined.set(iv);
        combined.set(encryptedBytes, iv.length);

        return bytesToBase64(combined);

    }

    else {

        let combined;

        try {
            combined = base64ToBytes(message.trim());
        } catch {
            throw new Error("Invalid encrypted text. Enter valid Base64.");
        }

        if (combined.length <= 12) {
            throw new Error("Invalid encrypted data.");
        }

        const iv = combined.slice(0, 12);
        const encrypted = combined.slice(12);

        try {

            const decrypted = await crypto.subtle.decrypt(
                {
                    name: "AES-GCM",
                    iv: iv
                },
                key,
                encrypted
            );

            return decoder.decode(decrypted);

        } catch {
            throw new Error(
                "Decryption failed. Check the key and encrypted text."
            );
        }

    }
}