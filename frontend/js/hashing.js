// =================================
// CRYPTEX - Hashing Algorithm
// =================================

async function generateHash() {

    const input = document.getElementById("hashInput").value;
    const algorithm = document.getElementById("hashType").value;
    const result = document.getElementById("hashResult");

    if (!input.trim()) {
        result.textContent = "Please enter a message first.";
        return;
    }

    try {

        const encoder = new TextEncoder();
        const data = encoder.encode(input);

        const hashBuffer = await crypto.subtle.digest(
            algorithm,
            data
        );

        const hashArray = Array.from(new Uint8Array(hashBuffer));

        const hashHex = hashArray
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        result.textContent = hashHex;

    } catch (error) {

        result.textContent = "Hash generation failed: " + error.message;

    }

}


// Copy Hash Result
async function copyHash() {

    const hash = document.getElementById("hashResult").textContent;

    if (!hash || hash === "Your hash will appear here...") {
        alert("Generate a hash first.");
        return;
    }

    try {

        await navigator.clipboard.writeText(hash);
        alert("Hash copied successfully!");

    } catch (error) {

        alert("Unable to copy hash.");

    }

}
// Process Hashing for Workspace
async function processHashText(message, algorithm) {

    if (!message.trim()) {
        throw new Error("Please enter a message first.");
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(message);

    const hashBuffer = await crypto.subtle.digest(
        algorithm,
        data
    );

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}