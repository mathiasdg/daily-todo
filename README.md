# 📝 Daily Todo App

A sleek and simple day-to-day todo application built with **Nuxt 4**, **Vue 3**, and **Tailwind CSS**. This project is my playground for honing Nuxt.js skills through hands-on tutorials, featuring persistent storage with SQLite and a responsive, modern UI.

![Nuxt](https://img.shields.io/badge/Nuxt-4.1.2-00DC82?style=flat&logo=nuxt.js)
![Vue](https://img.shields.io/badge/Vue-3.5.21-4FC08D?style=flat&logo=vue.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.0-38B2AC?style=flat&logo=tailwind-css)
![SQLite](https://img.shields.io/badge/SQLite-12.2.0-003B57?style=flat&logo=sqlite)

## ✨ Features

- 🚀 **Add, Edit, and Delete Todos**: Effortlessly manage your daily tasks
- 💾 **Persistent Storage**: Todos are saved to a local SQLite database
- 📱 **Responsive Design**: Looks great on desktop, tablet, and mobile
- 🎨 **Modern UI**: Styled with Tailwind CSS for a clean, intuitive experience
- ⚡ **Fast & Lightweight**: Powered by Nuxt's server-side rendering and optimized builds
- 🔔 **Sweet Alerts**: User-friendly notifications with SweetAlert2

## 🛠️ Tech Stack

- **Framework**: Nuxt 4 (Vue 3)
- **Styling**: Tailwind CSS
- **Database**: SQLite (via better-sqlite3)
- **Icons**: Nuxt Icon
- **Fonts**: Nuxt Fonts
- **Linting**: ESLint
- **Package Manager**: Bun

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Bun (for package management)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mathiasdg/daily-todo.git
   cd daily-todo
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Prepare the Nuxt project:
   ```bash
   bun run postinstall
   ```

### Development

Start the development server:
```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app in action!

### Build for Production

Build the application:
```bash
bun run build
```

Preview the production build locally:
```bash
bun run preview
```

## 📖 Usage

1. **Add a Todo**: Click the "Add Todo" button and enter your task
2. **Mark as Complete**: Check the box next to a todo to mark it done
3. **Edit a Todo**: Click the edit icon to modify an existing task
4. **Delete a Todo**: Use the delete button to remove unwanted tasks

All changes are automatically saved to the database!

## 📁 Project Structure

```
daily-todo/
├── app/
│   └── app.vue          # Main app component
├── public/              # Static assets
├── nuxt.config.ts       # Nuxt configuration
├── tailwind.config.js   # Tailwind CSS config
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## 🤝 Contributing

This is a personal learning project, but feel free to fork and experiment! If you have suggestions or improvements, open an issue or submit a pull request.

## 📄 License

This project is open source and available under the [https://mit-license.org/](LICENSE).

---

Built with ❤️ using Nuxt.js tutorials!