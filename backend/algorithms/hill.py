# =================================
# CRYPTEX - Hill Cipher
# 2x2 Matrix Encryption and Decryption
# =================================

def hill(text, key_text, decrypt=False):

    if not isinstance(text, str):
        raise TypeError("Text must be a string.")

    if not isinstance(key_text, str):
        raise TypeError("Key must be a string.")

    if not isinstance(decrypt, bool):
        raise TypeError("Decrypt must be True or False.")

    key_text = key_text.upper()

    if len(key_text) != 4 or not all('A' <= c <= 'Z' for c in key_text):
        raise ValueError("Key must contain exactly 4 English letters.")

    nums = [ord(c) - ord('A') for c in key_text]
    a, b, c, d = nums

    determinant = (a * d - b * c) % 26

    try:
        det_inverse = pow(determinant, -1, 26)
    except ValueError:
        raise ValueError("Key matrix is not invertible mod 26.")

    key = [[a, b], [c, d]]

    if decrypt:
        key = [
            [(det_inverse * d) % 26, (-det_inverse * b) % 26],
            [(-det_inverse * c) % 26, (det_inverse * a) % 26]
        ]

    text = text.upper()
    text = "".join(ch for ch in text if 'A' <= ch <= 'Z')

    if not text:
        raise ValueError("Please enter a valid English message.")

    if not decrypt and len(text) % 2 != 0:
        text += "X"

    if decrypt and len(text) % 2 != 0:
        raise ValueError("Encrypted text must have an even number of letters.")

    result = ""

    for i in range(0, len(text), 2):

        x = ord(text[i]) - ord('A')
        y = ord(text[i + 1]) - ord('A')

        block = [x, y]

        for row in key:
            value = sum(k * v for k, v in zip(row, block)) % 26
            result += chr(value + ord('A'))

    return result