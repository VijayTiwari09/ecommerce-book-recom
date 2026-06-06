# 📚 BookWorld - Online Book Recommendation System

BookWorld is a React-based online book recommendation application that provides personalized book suggestions based on the currently selected book's genre.

The project demonstrates a dynamic recommendation engine where users can browse books, view detailed information, and receive relevant recommendations through a "You May Also Like" section.

---

## 🚀 Features

### 📖 Book Catalog
- Browse a collection of books from multiple genres.
- View book details including:
  - Title
  - Author
  - Genre
  - Price
  - Rating
  - Description

### 🔍 Search Functionality
- Search books by title.
- Instant filtering of results.

### 🎯 Dynamic Recommendations
- Displays 4 recommended books.
- Recommendations are generated based on:
  - Same genre as the selected book.
  - Excludes the currently viewed book.
  - Prioritizes higher-rated books.

### 📱 Responsive Design
- Works across desktop, tablet, and mobile devices.

### ⚡ Fast Performance
- Built with Vite for fast development and build times.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|----------|
| React | Frontend UI Development |
| React Router | Routing & Navigation |
| JavaScript (ES6+) | Application Logic |
| Vite | Build Tool & Development Server |
| CSS | Styling & Responsive Design |

---

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── BookCard.jsx
│   └── YouMayAlsoLike.jsx
│
├── data/
│   └── books.js
│
├── pages/
│   ├── HomePage.jsx
│   └── ProductDetailPage.jsx
│
├── routes/
│   └── index.jsx
│
├── styles/
│   └── global.css
│
├── utils/
│   └── recommendations.js
│
├── App.jsx
├── main.jsx
```

---

## 🧠 Recommendation Logic

The recommendation engine follows a simple approach:

1. Identify the currently selected book.
2. Find books belonging to the same genre.
3. Exclude the selected book.
4. Sort matching books by rating.
5. Return the top 4 recommendations.

---

## ⚙️ Installation

```bash
npm install
npm run dev
```

---

## 🎯 How It Works

### Home Page
- Displays available books.
- Allows searching by title.
- Users can select a book to view details.

### Product Detail Page
- Displays complete information about the selected book.
- Dynamically loads recommendations.

### You May Also Like
- Shows related books from the same genre.
- Updates automatically when the selected book changes.

---

## 🤖 AI Usage

AI tools were used to:
- Assist with UI design ideas.
- Speed up component development.
- Suggest implementation approaches.
- Improve recommendation logic.

All generated code was reviewed, tested, and modified as needed.

---

## 📚 Learning Outcomes

Through this project, I gained experience in:

- React Component Architecture
- React Router
- State Management
- Dynamic Rendering
- Recommendation Systems
- Responsive UI Design
- Frontend Project Organization
- Vite Development Workflow

---

## 👨‍💻 Author

**Vijay Tiwari**

---

## 📄 License

This project is created for educational and demonstration purposes.
