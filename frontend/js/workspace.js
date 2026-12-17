// =================================
// CRYPTEX - Encryption Workspace
// Backend API Integration
// =================================

const CRYPTEX_API = "https://cryptex-jet.vercel.app";

// Stores the last analyzed Hill matrix
let workspaceHillAnalyzedMatrix = null;


// =================================
// API REQUEST FUNCTION
// =================================

async function sendAPIRequest(endpoint, data) {

    const response = await fetch(CRYPTEX_API + endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    let responseData;

    try {
        responseData = await response.json();
    } catch {
        throw new Error("Invalid response from CRYPTEX API.");
    }

    if (!response.ok) {
        throw new Error(
            responseData.detail || "Something went wrong with the API."
        );
    }

    return responseData.result;
}


// =================================
// SHOW OR HIDE ALGORITHM CONTROLS
// =================================

document.addEventListener("DOMContentLoaded", () => {

    const algorithmSelect = document.getElementById("algorithmSelect");

    algorithmSelect.addEventListener("change", updateWorkspaceControls);

    const hillInputs = [
        "workspaceHillA",
        "workspaceHillB",
        "workspaceHillC",
        "workspaceHillD"
    ];

    hillInputs.forEach(id => {

        document.getElementById(id).addEventListener("input", () => {

            workspaceHillAnalyzedMatrix = null;

            document.getElementById("workspaceHillStatus").textContent =
                "Matrix changed. Analyze it again.";

            document.getElementById("workspaceHillStatus").style.color =
                "#FF9F43";

            document.getElementById("workspaceHillDeterminant").textContent = "";
            document.getElementById("workspaceHillInverse").textContent = "";

        });

    });

    updateWorkspaceControls();

});


// =================================
// UPDATE WORKSPACE CONTROLS
// =================================

function updateWorkspaceControls() {

    const algorithm = document.getElementById("algorithmSelect").value;

    const keyContainer = document.getElementById("keyContainer");
    const rsaControls = document.getElementById("rsaControls");
    const hashControls = document.getElementById("hashControls");
    const hillMatrixControls = document.getElementById("hillMatrixControls");
    const operationContainer = document.getElementById("operationContainer");

    if (algorithm === "rsa") {

        keyContainer.style.display = "none";
        rsaControls.style.display = "block";
        hashControls.style.display = "none";
        hillMatrixControls.style.display = "none";
        operationContainer.style.display = "block";

    }

    else if (algorithm === "hashing") {

        keyContainer.style.display = "none";
        rsaControls.style.display = "none";
        hashControls.style.display = "block";
        hillMatrixControls.style.display = "none";
        operationContainer.style.display = "none";

    }

    else if (algorithm === "hill") {

        keyContainer.style.display = "none";
        rsaControls.style.display = "none";
        hashControls.style.display = "none";
        hillMatrixControls.style.display = "block";
        operationContainer.style.display = "block";

    }

    else {

        keyContainer.style.display = "block";
        rsaControls.style.display = "none";
        hashControls.style.display = "none";
        hillMatrixControls.style.display = "none";
        operationContainer.style.display = "block";

    }

}


// =================================
// HILL MATRIX FUNCTIONS
// =================================

function getWorkspaceHillValues() {

    const a = document.getElementById("workspaceHillA").value;
    const b = document.getElementById("workspaceHillB").value;
    const c = document.getElementById("workspaceHillC").value;
    const d = document.getElementById("workspaceHillD").value;

    const values = [a, b, c, d].map(value => {

        if (value.trim() === "") {
            throw new Error("Please fill in all four matrix values.");
        }

        return Number(value);

    });

    if (values.some(value =>
        !Number.isInteger(value) || value < 0 || value > 25
    )) {
        throw new Error("Matrix values must be integers between 0 and 25.");
    }

    return values;

}


function workspaceMod26(number) {

    return ((number % 26) + 26) % 26;

}


function workspaceGCD(a, b) {

    while (b !== 0) {

        const temp = b;

        b = a % b;
        a = temp;

    }

    return Math.abs(a);

}


function workspaceModularInverse(number) {

    number = workspaceMod26(number);

    for (let i = 1; i < 26; i++) {

        if ((number * i) % 26 === 1) {
            return i;
        }

    }

    return null;

}


// =================================
// ANALYZE HILL MATRIX
// =================================

function analyzeWorkspaceHillMatrix() {

    const status = document.getElementById("workspaceHillStatus");
    const determinantElement = document.getElementById("workspaceHillDeterminant");
    const inverseElement = document.getElementById("workspaceHillInverse");

    workspaceHillAnalyzedMatrix = null;

    try {

        const values = getWorkspaceHillValues();

        const [a, b, c, d] = values;

        const determinant = (a * d) - (b * c);
        const determinantMod26 = workspaceMod26(determinant);

        const gcdValue = workspaceGCD(determinantMod26, 26);

        determinantElement.textContent =
            `Determinant: ${determinant} | Determinant mod 26: ${determinantMod26}`;

        const determinantInverse = workspaceModularInverse(determinantMod26);

        if (determinantInverse === null || gcdValue !== 1) {

            status.textContent =
                "INVALID MATRIX - Encryption and decryption are disabled.";

            status.style.color = "#F87171";

            inverseElement.textContent =
                `GCD(${determinantMod26}, 26) = ${gcdValue}. No modular inverse exists.`;

            return;

        }

        validateHillKey(a, b, c, d);

        const inverseA = workspaceMod26(determinantInverse * d);
        const inverseB = workspaceMod26(determinantInverse * (-b));
        const inverseC = workspaceMod26(determinantInverse * (-c));
        const inverseD = workspaceMod26(determinantInverse * a);

        status.textContent =
            "VALID MATRIX - You can encrypt and decrypt.";

        status.style.color = "#20C982";

        inverseElement.textContent =
            `Determinant inverse: ${determinantInverse} | Inverse Matrix: [${inverseA}, ${inverseB}] [${inverseC}, ${inverseD}]`;

        workspaceHillAnalyzedMatrix = values.join(",");

    }

    catch (error) {

        status.textContent = "INVALID MATRIX - " + error.message;
        status.style.color = "#F87171";

        determinantElement.textContent = "";
        inverseElement.textContent = "";

    }

}


// =================================
// PROCESS SELECTED ALGORITHM
// =================================

async function processWorkspace() {

    const algorithm = document.getElementById("algorithmSelect").value;
    const operation = document.getElementById("operationSelect").value;

    const message = document.getElementById("workspaceInput").value;
    const key = document.getElementById("workspaceKey").value.trim();

    const decrypt = operation === "decrypt";

    const resultElement = document.getElementById("workspaceResult");

    resultElement.textContent = "Processing...";

    try {

        // =================================
        // CAESAR CIPHER
        // =================================

        if (algorithm === "caesar") {

            if (!key) {
                throw new Error("Please enter a shift value.");
            }

            const shift = Number(key);

            if (!Number.isInteger(shift) || shift < 0 || shift > 25) {
                throw new Error("Shift value must be between 0 and 25.");
            }

            const result = await sendAPIRequest("/api/caesar", {
                text: message,
                shift: shift,
                decrypt: decrypt
            });

            resultElement.textContent = result;

        }

        // =================================
        // PLAYFAIR CIPHER
        // =================================

        else if (algorithm === "playfair") {

            if (!key) {
                throw new Error("Please enter a keyword.");
            }

            const result = await sendAPIRequest("/api/playfair", {
                text: message,
                key: key,
                decrypt: decrypt
            });

            resultElement.textContent = result;

        }

        // =================================
        // HILL CIPHER
        // =================================

        else if (algorithm === "hill") {

            const values = getWorkspaceHillValues();

            const currentMatrix = values.join(",");

            if (workspaceHillAnalyzedMatrix !== currentMatrix) {

                throw new Error(
                    "Please analyze your Hill matrix first. If you changed any value, analyze it again."
                );

            }

            validateHillKey(
                values[0],
                values[1],
                values[2],
                values[3]
            );

            // Convert numeric matrix values into letters.
            // Example: [3, 3, 2, 5] becomes "DDCF".

            const hillKey = values
                .map(value => String.fromCharCode(value + 65))
                .join("");

            const result = await sendAPIRequest("/api/hill", {
                text: message,
                key_text: hillKey,
                decrypt: decrypt
            });

            resultElement.textContent = result;

        }

        // =================================
        // DES
        // =================================

        else if (algorithm === "des") {

            if (!key) {
                throw new Error("Please enter a DES key.");
            }

            let result;

            if (!decrypt) {

                result = await sendAPIRequest("/api/des/encrypt", {
                    text: message,
                    key: key
                });

            } else {

                result = await sendAPIRequest("/api/des/decrypt", {
                    cipher_hex: message.trim(),
                    key: key
                });

            }

            resultElement.textContent = result;

        }

        // =================================
        // AES
        // =================================

        else if (algorithm === "aes") {

            if (!key) {
                throw new Error("Please enter an AES key.");
            }

            let result;

            if (!decrypt) {

                result = await sendAPIRequest("/api/aes/encrypt", {
                    text: message,
                    key: key
                });

            } else {

                result = await sendAPIRequest("/api/aes/decrypt", {
                    cipher_text: message.trim(),
                    key: key
                });

            }

            resultElement.textContent = result;

        }

        // =================================
        // RSA
        // Keep using frontend Web Crypto API
        // =================================

        else if (algorithm === "rsa") {

            if (!decrypt) {

                resultElement.textContent =
                    await processRSAEncrypt(message);

            } else {

                resultElement.textContent =
                    await processRSADecrypt(message);

            }

        }

        // =================================
        // HASHING
        // =================================

        else if (algorithm === "hashing") {

            const hashType =
                document.getElementById("workspaceHashType").value;

            const result = await sendAPIRequest("/api/hashing", {
                text: message,
                algorithm: hashType
            });

            resultElement.textContent = result;

        }

    }

    catch (error) {

        resultElement.textContent = error.message;

    }

}


// =================================
// COPY RESULT
// =================================

function copyWorkspaceResult() {

    const result = document.getElementById("workspaceResult").textContent;

    if (
        !result ||
        result === "Your result will appear here..." ||
        result === "Processing..."
    ) {
        return;
    }

    navigator.clipboard.writeText(result)
        .then(() => {
            alert("Result copied successfully!");
        })
        .catch(() => {
            alert("Unable to copy result.");
        });

}
