# 🔐 Fullstack Auth Boilerplate (Google & GitHub)

A modern, high-performance monorepo boilerplate featuring **Bun** (Backend) and **React + Vite** (Frontend), structured with **Clean Architecture**. This template comes pre-configured with **Google and GitHub OAuth**, JWT authentication, and **Prisma ORM** with SQLite.

It's the perfect starting point to build a secure fullstack application.

## 🚀 Stack

- **Monorepo Manager**: [pnpm workspaces](https://pnpm.io/workspaces)
- **Backend**: [Bun](https://bun.sh) (Fast JavaScript runtime) + **Prisma ORM**
- **Frontend**: [React](https://react.dev) + [Vite](https://vitejs.dev) + Context API
- **Database**: SQLite (Local)
- **Architecture**: Domain-Driven Design (DDD) / Clean Architecture principles

---

## 🛠️ Getting Started

### 1. Requirements

- Install `bun` and `pnpm`.

### 2. Environment Variables

Before running the application, you need to configure your environment variables.
Copy the example files and fill in your actual OAuth keys:

**For the Backend (`packages/backend`):**

```bash
cp packages/backend/.env.example packages/backend/.env
```

Ensure you have set up your Google Console correctly, and fill in `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. _(Note: Database path and URL are already pre-filled for local SQLite)._

**For the Frontend (`packages/frontend`):**

```bash
cp packages/frontend/.env.example packages/frontend/.env
```

_(The default `VITE_API_URL` is `http://localhost:3000`)_

### 3. Installation & Database Setup

To install all dependencies across the workspaces and automatically initialize the SQLite database using Prisma, simply run:

```bash
pnpm setup
```

_Behind the scenes, this runs `pnpm install` followed by `pnpm db:push` to apply the Prisma schema to the database file._

### 4. Run Development Server

Start both backend (watch mode) and frontend (HMR) in parallel:

```bash
pnpm dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:3000`

---

## 🗄️ Database Management (Prisma)

You can easily visualize and manage your users saved in the SQLite database by spinning up Prisma Studio.

From the root folder, run:

```bash
pnpm db:studio
```

This will open up a web interface at `http://localhost:5555` where you can see your tables, delete old users, or manually edit data.

---

## 📦 Available Scripts

### General

- `pnpm dev`: Starts both frontend and backend development servers.
- `pnpm setup`: Installs dependencies and pushes the Prisma schema.
- `pnpm db:push`: Manually pushes new Prisma schema changes to the SQLite database.
- `pnpm db:studio`: Opens Prisma Studio to view the database visually.

### Production

Build and run the optimized production application (Backend on port 4000):

```bash
pnpm clean:all
pnpm build
pnpm prod
```

### Maintenance

- **Clean Artifacts** (`dist`, `coverage`): `pnpm clean:all`
- **Full Reset** (Nuke `node_modules` and artifacts): `pnpm nuke`

---

## 📂 Project Structure

```text
├── packages/
│   ├── backend/    # Bun HTTP Server + Prisma + Auth Architecture
│   │   ├── prisma/ # Database Schema & Configuration
│   │   └── src/    # Clean Architecture Layers (Domain, UseCases, Presentation, Infra)
│   ├── frontend/   # React + Vite Application
│   └── shared/     # Shared Types & Interfaces between front/back
├── pnpm-workspace.yaml
└── package.json    # Root scripts
```
