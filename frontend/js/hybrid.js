// =================================
// CRYPTEX - Hybrid Encryption
// AES-GCM + RSA-OAEP
// =================================

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("hybridEncryptButton")
        .addEventListener("click", encryptHybrid);

    document.getElementById("hybridDecryptButton")
        .addEventListener("click", decryptHybrid);

    document.getElementById("hybridCopyButton")
        .addEventListener("click", copyHybridPackage);

});


// =================================
// Encrypt Message
// =================================

async function encryptHybrid() {

    const message = document.getElementById("hybridMessage").value;

    const packageField = document.getElementById("hybridEncryptedPackage");
    const result = document.getElementById("hybridEncryptResult");

    try {

        result.textContent = "Encrypting message...";
        packageField.value = "";

        if (!message.trim()) {
            throw new Error("Please enter a message first.");
        }

        if (!rsaPublicKey) {
            throw new Error("Please generate RSA keys first.");
        }

        // Generate random AES-128 key
        const aesKey = await crypto.subtle.generateKey(
            {
                name: "AES-GCM",
                length: 128
            },
            true,
            ["encrypt", "decrypt"]
        );

        // Export AES key
        const rawAESKey = await crypto.subtle.exportKey(
            "raw",
            aesKey
        );

        // Generate random IV
        const iv = crypto.getRandomValues(
            new Uint8Array(12)
        );

        // Encrypt message using AES-GCM
        const encryptedMessage = await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            aesKey,
            encoder.encode(message)
        );

        // Encrypt AES key using RSA public key
        const encryptedAESKey = await crypto.subtle.encrypt(
            {
                name: "RSA-OAEP"
            },
            rsaPublicKey,
            rawAESKey
        );

        // Create encrypted package
        const encryptedPackage = {
            algorithm: "AES-128-GCM + RSA-OAEP",
            encryptedAESKey: bytesToBase64(
                new Uint8Array(encryptedAESKey)
            ),
            iv: bytesToBase64(iv),
            encryptedMessage: bytesToBase64(
                new Uint8Array(encryptedMessage)
            )
        };

        // Convert package to JSON
        const packageText = JSON.stringify(
            encryptedPackage,
            null,
            4
        );

        packageField.value = packageText;

        result.textContent =
            "Message encrypted successfully!";

    } catch (error) {

        result.textContent =
            "Encryption failed: " + error.message;

    }

}


// =================================
// Decrypt Message
// =================================

async function decryptHybrid() {

    const packageText = document.getElementById(
        "hybridDecryptPackage"
    ).value.trim();

    const result = document.getElementById(
        "hybridDecryptResult"
    );

    try {

        result.textContent = "Decrypting message...";

        if (!rsaPrivateKey) {
            throw new Error("Please generate RSA keys first.");
        }

        if (!packageText) {
            throw new Error("Please paste the encrypted package.");
        }

        // Read encrypted package
        let encryptedPackage;

        try {
            encryptedPackage = JSON.parse(packageText);
        } catch {
            throw new Error("Invalid encrypted package format.");
        }

        if (
            !encryptedPackage.encryptedAESKey ||
            !encryptedPackage.iv ||
            !encryptedPackage.encryptedMessage
        ) {
            throw new Error("Encrypted package is incomplete.");
        }

        // Decode package values
        const encryptedAESKey = base64ToBytes(
            encryptedPackage.encryptedAESKey
        );

        const iv = base64ToBytes(
            encryptedPackage.iv
        );

        const encryptedMessage = base64ToBytes(
            encryptedPackage.encryptedMessage
        );

        if (iv.length !== 12) {
            throw new Error("Invalid AES initialization vector.");
        }

        // Decrypt AES key using RSA private key
        const rawAESKey = await crypto.subtle.decrypt(
            {
                name: "RSA-OAEP"
            },
            rsaPrivateKey,
            encryptedAESKey
        );

        // Import recovered AES key
        const aesKey = await crypto.subtle.importKey(
            "raw",
            rawAESKey,
            {
                name: "AES-GCM"
            },
            false,
            ["decrypt"]
        );

        // Decrypt original message
        const decryptedMessage = await crypto.subtle.decrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            aesKey,
            encryptedMessage
        );

        result.textContent =
            new TextDecoder().decode(decryptedMessage);

    } catch (error) {

        result.textContent =
            "Decryption failed. Check the encrypted package and RSA private key.";

    }

}


// =================================
// Copy Encrypted Package
// =================================

async function copyHybridPackage() {

    const packageField = document.getElementById(
        "hybridEncryptedPackage"
    );

    const result = document.getElementById(
        "hybridEncryptResult"
    );

    try {

        if (!packageField.value) {
            throw new Error("Encrypt a message first.");
        }

        await navigator.clipboard.writeText(
            packageField.value
        );

        result.textContent =
            "Encrypted package copied successfully!";

    } catch (error) {

        result.textContent =
            "Could not copy the encrypted package.";

    }

}