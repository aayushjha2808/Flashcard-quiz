# CodeAlpha_FlashcardQuizApp ⚡

> **CodeAlpha App Development Internship — Task 1: Flashcard Quiz App**

An interactive, responsive, and feature-rich **Flashcard Quiz Web Application** designed for modern studying and exam preparation.

---

## 🌟 Key Features

* **3D Perspective Card Flipping**: Flip flashcards smoothly with a single click, keyboard shortcuts (<kbd>Space</kbd>), or the "Show Answer" button.
* **Full CRUD Customization**:
  * **Add** new flashcards with questions, answers, categories, and difficulty levels.
  * **Edit** existing flashcard content anytime.
  * **Delete** unwanted flashcards.
  * **Create Custom Decks** for different subjects (Computer Science, Web Development, Languages, Trivia).
* **Self-Assessment & Quiz Mode**:
  * Mark cards as **✅ Got it Right!** or **❌ Needs Review**.
  * Dynamic progress bar showing deck mastery.
  * Summary Modal upon completing a study deck with score percentage.
* **Deck Utilities**:
  * **Shuffle Deck**: Randomize card order for better memory testing.
  * **JSON Backup & Restore**: Export and Import flashcard decks as downloadable `.json` files.
  * **LocalStorage Persistence**: Auto-saves custom cards, decks, and progress across sessions.
* **Modern UI & Aesthetics**:
  * Glassmorphism dark layout, sleek gradients, and micro-interactions.
  * Mobile-responsive interface with touch support.
  * Keyboard navigation (<kbd>←</kbd> Previous, <kbd>→</kbd> Next, <kbd>Space</kbd> Flip).

---

## 📁 Project Structure

```
CodeAlpha_FlashcardQuizApp/
├── index.html        # Main application HTML interface
├── css/
│   └── styles.css    # Custom CSS styles, glassmorphism layout, 3D flip animation
├── js/
│   ├── sampleData.js # Preloaded study decks (Web Dev, Computer Science, Trivia)
│   ├── storage.js    # LocalStorage CRUD and JSON Export/Import module
│   └── app.js        # Core controller handling deck navigation, modals, and hotkeys
└── README.md         # Project documentation and submission guide
```

---

## 🚀 How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/YourUsername/CodeAlpha_FlashcardQuizApp.git
   ```
2. Open `index.html` directly in any web browser (Chrome, Firefox, Edge, Safari).
3. (Optional) Run using a local development server like VS Code Live Server or Python:
   ```bash
   python -m http.server 8000
   ```

---

## 💻 Tech Stack

* **HTML5** (Semantic structure & accessible modals)
* **Vanilla CSS3** (Custom CSS properties, 3D Transforms, Glassmorphism, Flexbox/Grid layout)
* **Modern JavaScript ES6+** (DOM manipulation, LocalStorage API, File API)

---

## 📜 License & Acknowledgements

Created for the **CodeAlpha App Development Internship Program**.
All rights reserved.
