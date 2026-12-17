# =================================
# CRYPTEX - RSA Algorithm
# Encryption and Decryption
# =================================

def gcd(a, b):
    while b:
        a, b = b, a % b
    return a


def is_prime(n):

    if not isinstance(n, int) or isinstance(n, bool) or n < 2:
        return False

    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False

    return True


def generate_keys(p, q, e):

    if not is_prime(p) or not is_prime(q):
        raise ValueError("p and q must be prime numbers.")

    if p == q:
        raise ValueError("p and q must be different.")

    n = p * q

    if n <= 255:
        raise ValueError("p * q must be greater than 255.")

    phi = (p - 1) * (q - 1)

    if not isinstance(e, int) or isinstance(e, bool):
        raise ValueError("e must be an integer.")

    if not (1 < e < phi) or gcd(e, phi) != 1:
        raise ValueError("Invalid public exponent e.")

    d = pow(e, -1, phi)

    return {
        "public_key": (e, n),
        "private_key": (d, n),
        "n": n,
        "phi": phi
    }


def encrypt(text, e, n):

    if not isinstance(text, str):
        raise TypeError("Text must be a string.")

    if not text or not text.isascii():
        raise ValueError("Only English text and ASCII characters are allowed.")

    if n <= 255:
        raise ValueError("n must be greater than 255.")

    data = text.encode("ascii")

    return [
        pow(byte, e, n)
        for byte in data
    ]


def decrypt(cipher, d, n):

    if not isinstance(cipher, list) or not cipher:
        raise ValueError("Invalid ciphertext.")

    if n <= 255:
        raise ValueError("n must be greater than 255.")

    data = []

    for c in cipher:

        if not isinstance(c, int) or isinstance(c, bool):
            raise ValueError("Cipher values must be integers.")

        if not 0 <= c < n:
            raise ValueError("Invalid cipher value.")

        m = pow(c, d, n)

        if m > 127:
            raise ValueError("Invalid key or ciphertext.")

        data.append(m)

    try:
        return bytes(data).decode("ascii")
    except UnicodeDecodeError:
        raise ValueError("Decryption failed.")