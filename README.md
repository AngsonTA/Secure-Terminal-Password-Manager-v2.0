# 🔐 Secure Terminal Password Manager v2.0

A **secure and interactive password strength analyzer** built with **HTML, CSS, and JavaScript** — designed for privacy-minded users and cybersecurity learners.  
This project evaluates password strength, generates random passwords, performs reversible encryption/decryption (demo logic), and ensures no data is ever stored.

---

## 🚀 Features

✅ **Password Strength Checker**
- Rates your password as Weak, Medium, or Strong.
- Scores based on **length, uppercase/lowercase letters, numbers, special characters, and white spaces**.

✅ **Random Password Generator**
- Instantly creates secure passwords of customizable length.
- Copy to clipboard with one click.

✅ **Encryption & Decryption**
- Demonstrates password encryption logic using Base64 encoding (simulated cryptography).
- Useful for educational understanding of encoding vs. real encryption.

✅ **Privacy-First**
- Your passwords are **never stored** or transmitted anywhere.

✅ **User-Friendly Interface**
- Modern UI with glowing terminal-style effects.
- 100% client-side JavaScript application.

---

## 🧠 Project Aim

To create a **client-side password management demo** that educates beginners about:
- Password strength evaluation logic.
- The difference between encoding and encryption.
- How to safely handle passwords in cybersecurity environments.

This tool serves as a stepping stone for learning **cryptography, data protection, and web security fundamentals**.

---

## ⚙️ Tech Stack

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure & layout |
| **CSS3** | Styling and UI animations |
| **JavaScript (Vanilla)** | Core logic for password analysis, generation, and encryption |
| **Base64 (btoa/atob)** | Simulated encryption/decryption |
| **Clipboard API** | Copying password output |

---

## 🧩 How It Works (Logic Overview)

1. User enters a password in the input field.  
2. JavaScript counts:
   - Uppercase, lowercase, digits, special characters, whitespace.
3. A score (1–5) is computed based on variety and length.  
4. Remarks such as **“Weak”, “Moderate”, “Strong”, “Very Strong”** are displayed.  
5. Optional: Generate random passwords or encrypt/decrypt with a passphrase.

---

## 🧰 Installation & Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/AngsonTA/Secure-Terminal-Password-Manager-v2.0.git
