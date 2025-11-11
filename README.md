# Account Management Web App (React + Tailwind)

This is a simple React web application that allows users to **register**, **log in**, and **manage their account information**.  
The application uses **localStorage** to store user data and **React Router** to navigate between pages.  
**Tailwind CSS** is used for styling.

---

## ✨ Features

- Create a new account (Register page)
- Log in with an existing account (Login page)
- View and edit your account details (Profile page)
- Protected route → profile can only be opened after login
- Clean and responsive UI using Tailwind CSS

---

## 🛠️ Tech Used

| Technology   | Purpose                 |
| ------------ | ----------------------- |
| React (Vite) | Frontend framework      |
| React Router | Page navigation         |
| Tailwind CSS | Styling                 |
| localStorage | Store user data locally |

---

## 🚀 Getting Started

```bash
git clone <repository-link>
cd account-app
npm install
npm run dev

```

src/
├─ pages/
│ ├─ Login.jsx
│ ├─ Register.jsx
│ └─ Profile.jsx
├─ components/
│ └─ ProtectedRoute.jsx
├─ App.jsx
└─ main.jsx
