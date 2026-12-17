from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from algorithms.caesar import caesar
from algorithms.playfair import playfair
from algorithms.hill import hill
from algorithms.des import des_encrypt, des_decrypt
from algorithms.aes import aes_encrypt, aes_decrypt
from algorithms.rsa import generate_keys, encrypt, decrypt
from algorithms.hashing import hash_text


app = FastAPI(
    title="CRYPTEX API",
    description="Cryptography Learning and Encryption Platform",
    version="1.0.0"
)


# =================================
# CORS Configuration
# =================================

app.add_middleware(
    CORSMiddleware,
   allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "https://cryptex-frontend-omega.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =================================
# Request Models
# =================================

class CaesarRequest(BaseModel):
    text: str
    shift: int
    decrypt: bool = False


class PlayfairRequest(BaseModel):
    text: str
    key: str
    decrypt: bool = False


class HillRequest(BaseModel):
    text: str
    key_text: str
    decrypt: bool = False


class DESRequest(BaseModel):
    text: str
    key: str


class DESDecryptRequest(BaseModel):
    cipher_hex: str
    key: str


class AESRequest(BaseModel):
    text: str
    key: str


class AESDecryptRequest(BaseModel):
    cipher_text: str
    key: str


class RSAKeyRequest(BaseModel):
    p: int
    q: int
    e: int


class RSAEncryptRequest(BaseModel):
    text: str
    e: int
    n: int


class RSADecryptRequest(BaseModel):
    cipher: list[int]
    d: int
    n: int


class HashRequest(BaseModel):
    text: str
    algorithm: str


# =================================
# Home
# =================================

@app.get("/")
def home():
    return {
        "message": "Welcome to CRYPTEX API",
        "status": "Running Successfully"
    }


# =================================
# Health Check
# =================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


# =================================
# Caesar Cipher API
# =================================

@app.post("/api/caesar")
def caesar_endpoint(request: CaesarRequest):

    try:
        result = caesar(
            request.text,
            request.shift,
            request.decrypt
        )

        return {
            "algorithm": "Caesar Cipher",
            "operation": "decryption" if request.decrypt else "encryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# Playfair Cipher API
# =================================

@app.post("/api/playfair")
def playfair_endpoint(request: PlayfairRequest):

    try:
        result = playfair(
            request.text,
            request.key,
            request.decrypt
        )

        return {
            "algorithm": "Playfair Cipher",
            "operation": "decryption" if request.decrypt else "encryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# Hill Cipher API
# =================================

@app.post("/api/hill")
def hill_endpoint(request: HillRequest):

    try:
        result = hill(
            request.text,
            request.key_text,
            request.decrypt
        )

        return {
            "algorithm": "Hill Cipher",
            "operation": "decryption" if request.decrypt else "encryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# DES Encryption API
# =================================

@app.post("/api/des/encrypt")
def des_encrypt_endpoint(request: DESRequest):

    try:
        result = des_encrypt(
            request.text,
            request.key
        )

        return {
            "algorithm": "DES",
            "operation": "encryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# DES Decryption API
# =================================

@app.post("/api/des/decrypt")
def des_decrypt_endpoint(request: DESDecryptRequest):

    try:
        result = des_decrypt(
            request.cipher_hex,
            request.key
        )

        return {
            "algorithm": "DES",
            "operation": "decryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# AES Encryption API
# =================================

@app.post("/api/aes/encrypt")
def aes_encrypt_endpoint(request: AESRequest):

    try:
        result = aes_encrypt(
            request.text,
            request.key
        )

        return {
            "algorithm": "AES-128-GCM",
            "operation": "encryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# AES Decryption API
# =================================

@app.post("/api/aes/decrypt")
def aes_decrypt_endpoint(request: AESDecryptRequest):

    try:
        result = aes_decrypt(
            request.cipher_text,
            request.key
        )

        return {
            "algorithm": "AES-128-GCM",
            "operation": "decryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# RSA Key Generation API
# =================================

@app.post("/api/rsa/keygen")
def rsa_keygen_endpoint(request: RSAKeyRequest):

    try:
        result = generate_keys(
            request.p,
            request.q,
            request.e
        )

        return {
            "algorithm": "RSA",
            "public_key": result["public_key"],
            "private_key": result["private_key"],
            "n": result["n"],
            "phi": result["phi"]
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# RSA Encryption API
# =================================

@app.post("/api/rsa/encrypt")
def rsa_encrypt_endpoint(request: RSAEncryptRequest):

    try:
        result = encrypt(
            request.text,
            request.e,
            request.n
        )

        return {
            "algorithm": "RSA",
            "operation": "encryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# RSA Decryption API
# =================================

@app.post("/api/rsa/decrypt")
def rsa_decrypt_endpoint(request: RSADecryptRequest):

    try:
        result = decrypt(
            request.cipher,
            request.d,
            request.n
        )

        return {
            "algorithm": "RSA",
            "operation": "decryption",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))


# =================================
# SHA-2 Hashing API
# =================================

@app.post("/api/hashing")
def hashing_endpoint(request: HashRequest):

    try:
        result = hash_text(
            request.text,
            request.algorithm
        )

        return {
            "algorithm": request.algorithm,
            "operation": "hashing",
            "result": result
        }

    except (TypeError, ValueError) as error:
        raise HTTPException(status_code=400, detail=str(error))
