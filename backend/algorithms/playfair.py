# =================================
# CRYPTEX - Playfair Cipher
# Encryption and Decryption
# =================================

ALPHABET = "ABCDEFGHIKLMNOPQRSTUVWXYZ"


def make_matrix(key):

    if not isinstance(key, str):
        raise TypeError("Key must be a string.")

    key = key.upper().replace("J", "I")
    key = "".join(c for c in key if 'A' <= c <= 'Z')

    if not key:
        raise ValueError("Please enter a valid key.")

    letters = ""

    for c in key + ALPHABET:
        if c not in letters:
            letters += c

    return [letters[i:i + 5] for i in range(0, 25, 5)]


def find(matrix, ch):

    for r in range(5):
        for c in range(5):
            if matrix[r][c] == ch:
                return r, c

    raise ValueError("Character not found in matrix.")


def make_pairs(text):

    text = text.upper().replace("J", "I")
    text = "".join(c for c in text if 'A' <= c <= 'Z')

    pairs = []
    i = 0

    while i < len(text):

        a = text[i]

        if i + 1 >= len(text):
            b = "Q" if a == "X" else "X"
            i += 1

        elif text[i] == text[i + 1]:
            b = "Q" if a == "X" else "X"
            i += 1

        else:
            b = text[i + 1]
            i += 2

        pairs.append((a, b))

    return pairs


def playfair(text, key, decrypt=False):

    if not isinstance(text, str):
        raise TypeError("Text must be a string.")

    if not isinstance(decrypt, bool):
        raise TypeError("Decrypt must be True or False.")

    matrix = make_matrix(key)

    text = text.upper().replace("J", "I")
    text = "".join(c for c in text if 'A' <= c <= 'Z')

    if decrypt and len(text) % 2 != 0:
        raise ValueError("Encrypted text must contain an even number of letters.")

    if decrypt:
        pairs = [
            (text[i], text[i + 1])
            for i in range(0, len(text), 2)
        ]
        step = -1

    else:
        pairs = make_pairs(text)
        step = 1

    result = ""

    for a, b in pairs:

        r1, c1 = find(matrix, a)
        r2, c2 = find(matrix, b)

        if r1 == r2:
            result += matrix[r1][(c1 + step) % 5]
            result += matrix[r2][(c2 + step) % 5]

        elif c1 == c2:
            result += matrix[(r1 + step) % 5][c1]
            result += matrix[(r2 + step) % 5][c2]

        else:
            result += matrix[r1][c2]
            result += matrix[r2][c1]

    return result