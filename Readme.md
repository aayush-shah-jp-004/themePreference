🌗 Theme Switcher (Light / Dark Mode)

A simple Light & Dark Theme Switcher built using HTML, CSS, and JavaScript.
It automatically detects the user’s system theme, allows manual switching, and remembers the selected theme using LocalStorage.

🚀 Features

🌙 Auto theme detection based on system preferences

🔁 One-click theme toggle

💾 Theme persistence using localStorage

🎨 Uses CSS variables for clean theming

⚡ Lightweight & beginner-friendly

🛠️ Technologies Used

HTML5

CSS3 (Custom Properties / Variables)

JavaScript (DOM + LocalStorage + Media Queries)

📂 Project Structure
📁 Theme-Switcher
│── index.html
│── style.css
│── script.js
│── README.md

📸 How It Works

On page load:

Checks localStorage for a saved theme

If not found, detects system theme automatically

Clicking the “Set theme” button:

Toggles between Light and Dark mode

Saves the selected theme in localStorage

Listens for system theme changes if no manual theme is set

🧠 Core Concepts Used

window.matchMedia()

prefers-color-scheme

classList.add() / classList.remove()

localStorage.setItem() / localStorage.getItem()

👨‍💻 Author

Aayush Shah
Beginner Web Developer | Learning JavaScript & Frontend Development

⭐ If you like this project, don’t forget to star the repository!