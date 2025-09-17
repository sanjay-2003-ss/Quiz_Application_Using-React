# Quiz Application Using React

A simple quiz application built with **React** where users can enter their name, attempt quiz questions, and view their score at the end.  

## ✨ Features  
- **Home Page**: Enter your name before starting the quiz.  
- **Quiz Page**: Answer multiple-choice questions one by one.  
  - Score updates on correct answers.  
  - Navigates to result after last question.  
- **Result Page**: Displays user’s name and final score.  
- **Protected Routes**: Prevents accessing Quiz or Result without entering a name.  
- **Navigation**: Built with React Router DOM.  

## 🛠️ Tech Stack  
- React (Functional Components + Hooks)  
- React Router DOM (BrowserRouter, Routes, Route, Navigate)  
- useState and useEffect for state handling  

## 📂 Folder Structure  
src/
│── App.jsx
│── pages/
│ ├── Home.jsx
│ ├── Quiz.jsx
│ └── Result.jsx
