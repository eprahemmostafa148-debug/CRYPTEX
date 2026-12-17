# =================================
# CRYPTEX - Caesar Cipher
# Encryption and Decryption
# =================================

def caesar(text, shift, decrypt=False):

    if not isinstance(text, str):
        raise TypeError("Text must be a string.")

    if isinstance(shift, bool) or not isinstance(shift, int):
        raise TypeError("Shift must be an integer.")

    if not isinstance(decrypt, bool):
        raise TypeError("Decrypt must be True or False.")

    if decrypt:
        shift = -shift

    result = ""

    for ch in text:

        if 'A' <= ch <= 'Z':
            base = ord('A')

        elif 'a' <= ch <= 'z':
            base = ord('a')

        else:
            result += ch
            continue

        result += chr((ord(ch) - base + shift) % 26 + base)

    return result