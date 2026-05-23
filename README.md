# Caesar Cipher Engine
### SkillCraft Technology

A beautiful, interactive Caesar Cipher encryption & decryption tool built with pure HTML, CSS, and JavaScript — no frameworks required.

---

## Features

- **Encrypt & Decrypt** — Switch between modes with a single click
- **Adjustable Shift** — Drag the slider (1–25) to change the cipher shift value
- **Live Cipher Wheel** — Visual rotating cipher wheel updates as you change the shift
- **Alphabet Map** — See every letter's substitution at a glance
- **Copy to Clipboard** — Instantly copy the output
- **Use as Input** — Pipe the output back as input for chained operations
- **Character Counter** — Tracks your message length in real time
- **Keyboard Shortcut** — `Ctrl+Enter` / `Cmd+Enter` to run cipher from the textarea

---

## How to Run

Simply open `index.html` in any modern web browser.

No server, no installation, no dependencies (fonts are loaded from Google Fonts).

---

## Project Structure

```
caesar-cipher/
├── index.html          # Main app shell
├── css/
│   └── style.css       # All styling (dark industrial theme)
├── js/
│   ├── cipher.js       # Core Caesar cipher algorithm
│   └── ui.js           # UI interactions and canvas wheel
└── README.md
```

---

## Algorithm

The Caesar cipher shifts each letter in the alphabet by a fixed number of positions.

**Encryption:** `E(x) = (x + shift) mod 26`  
**Decryption:** `D(x) = (x − shift + 26) mod 26`

Non-alphabetic characters (spaces, punctuation, numbers) are preserved unchanged.

---

## Example

| Mode    | Message        | Shift | Result         |
|---------|----------------|-------|----------------|
| Encrypt | `Hello World`  | 3     | `Khoor Zruog`  |
| Decrypt | `Khoor Zruog`  | 3     | `Hello World`  |

---

© 2025 SkillCraft Technology
