# CRYPTEX
### Understand. Encrypt. Secure.

Cryptography Learning and Encryption Platform.

## Technologies
- HTML, CSS, JavaScript
- Python
- FastAPI
- AES, DES, RSA, Caesar, Playfair, Hill
- SHA-2 Hashing

## Backend Setup
Open a terminal in the project root and run:

    py -m venv backend/venv
    backend/venv/Scripts/activate
    pip install -r backend/requirements.txt
    python -m uvicorn main:app --reload --app-dir backend

Backend API:
http://127.0.0.1:8000

API Documentation:
http://127.0.0.1:8000/docs

## Frontend Setup
Open a second terminal and run:

    cd frontend
    python -m http.server 5500

Open the website:
http://127.0.0.1:5500/index.html

Keep both terminals running while using the website.
