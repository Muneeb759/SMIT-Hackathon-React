# StudentMS — Student Management Dashboard

A student management system front end built for the SMIT hackathon: manage students, track performance and analyse results with charts. It talks to a FastAPI backend.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=flat-square) ![FastAPI](https://img.shields.io/badge/FastAPI_backend-009688?style=flat-square&logo=fastapi&logoColor=white) ![License: MIT](https://img.shields.io/badge/License-MIT-7F5AF0?style=flat-square)

## Features

- Create, view, update and delete students (`fetchStudents`, `createStudent`, `updateStudent`, `deleteStudent`)
- Dashboard with performance and GPA analytics in Recharts
- Student table, form and detail drawer
- Animations with Framer Motion and toast notifications

## Project structure

```
src/
  api.js
  App.jsx
  components/  (Dashboard, Sidebar, Navbar, StudentTable, StudentForm, StudentDrawer, FAB)
  pages/       (Home, DashboardPage, Students, About)
```

## Run locally

```bash
git clone https://github.com/Muneeb759/SMIT-Hackathon-React.git
cd SMIT-Hackathon-React
npm install
npm run dev
```

Vite prints the local URL (usually http://localhost:5173).

> The app expects the FastAPI backend running locally at `http://127.0.0.1` (see `src/api.js`).

## Author

**Muhammad Muneeb** · [Portfolio](https://m-muneeb.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/muhammad-muneeb19/) · [GitHub](https://github.com/Muneeb759)

## License

Released under the [MIT License](LICENSE).
