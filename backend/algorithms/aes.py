# =================================
# CRYPTEX - AES-128 GCM
# Encryption and Decryption
# =================================

import os
import base64

from cryptography.hazmat.primitives.ciphers.aead import AESGCM


def validate_key(key):

    if not isinstance(key, str):
        raise TypeError("Key must be a string.")

    if not key.isascii() or len(key) != 16:
        raise ValueError("AES-128 key must contain exactly 16 ASCII characters.")

    return key.encode("utf-8")


def aes_encrypt(text, key):

    if not isinstance(text, str):
        raise TypeError("Text must be a string.")

    key_bytes = validate_key(key)
    iv = os.urandom(12)
    aes = AESGCM(key_bytes)

    encrypted = aes.encrypt(
        iv,
        text.encode("utf-8"),
        None
    )

    result = iv + encrypted

    return base64.b64encode(result).decode("ascii")


def aes_decrypt(cipher_text, key):

    if not isinstance(cipher_text, str):
        raise TypeError("Ciphertext must be a string.")

    key_bytes = validate_key(key)

    try:
        data = base64.b64decode(cipher_text, validate=True)
    except Exception:
        raise ValueError("Invalid Base64 ciphertext.")

    if len(data) < 28:
        raise ValueError("Invalid AES-GCM ciphertext.")

    iv = data[:12]
    encrypted = data[12:]

    aes = AESGCM(key_bytes)

    try:
        decrypted = aes.decrypt(
            iv,
            encrypted,
            None
        )
        return decrypted.decode("utf-8")

    except Exception:
        raise ValueError("Decryption failed: invalid key or ciphertext.")