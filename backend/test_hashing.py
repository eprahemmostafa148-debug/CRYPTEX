from algorithms.hashing import hash_text

message = "abc"

expected_results = {
    "sha256": (
        "ba7816bf8f01cfea414140de5dae2223"
        "b00361a396177a9cb410ff61f20015ad"
    ),
    "sha384": (
        "cb00753f45a35e8bb5a03d699ac65007"
        "272c32ab0eded1631a8b605a43ff5bed"
        "8086072ba1e7cc2358baeca134c825a7"
    ),
    "sha512": (
        "ddaf35a193617abacc417349ae204131"
        "12e6fa4e89a97ea20a9eeee64b55d39a"
        "2192992a274fc1a836ba3c23a3feebbd"
        "454d4423643ce80e2a9ac94fa54ca49f"
    )
}

for algorithm, expected in expected_results.items():

    result = hash_text(message, algorithm)

    if result == expected:
        print(f"{algorithm.upper()}: PASSED")
    else:
        print(f"{algorithm.upper()}: FAILED")
        print("Expected:", expected)
        print("Actual:  ", result)