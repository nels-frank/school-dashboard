# Modern School Management System

### Full-Stack School Management Platform

A modern full-stack school management application designed to help schools manage students, users, academic information and administrative operations through a centralized web-based dashboard.

---

## 🚀 Live Project

https://school-dashboard-kappa-three.vercel.app/

---

## 📸 Project Preview

![Modern School Management System](public/images/AdminDashboard.JPG)

---

## ✨ Key Features

* 🏫 School management
* 👨‍🎓 Student registration and management
* 👥 User and role management
* 📊 Administrative dashboard
* 📚 Academic data management
* 🔐 Authentication and role-based access
* 📝 Form validation and structured data handling
* 📱 Responsive interface
* 🔌 Backend API integration
* 🗄️ PostgreSQL database
* ☁️ Production deployment

---

## 📸 Screenshots

### User Dashboard

![Main Portal](public/images/ParentDashboard.JPG)

![Student Portal](public/images/StudentDashboard.JPG)

![Student Portal](public/images/TeacherDashboard.JPG)

### Landing Page - Hero Section

![Landing Page](public/images/LandingPageHeroSection.JPG)

### User Login
![Responsive Design](public/images/UserLogin.JPG)

### Student Management

![Student Registration First Part](public/images/StudentRegistrationA.JPG)

![Student Registration Second Part](public/images/StudentRegistrationB.JPG)

![Student List](public/images/StudentsList.JPG)

### Class Management

![Class Management](public/images/Class-ClassSections.JPG)

### Parent Portal
![Responsive Design](public/images/ParentChildren.JPG)

### Subject Registration
![Responsive Design](public/images/SubjectRegistration.JPG)

### Responsive Design
![Responsive Design](public/images/MobileViewA.JPG)

![Responsive Design](public/images/MobileViewB.JPG)
---

## 🛠️ Technology Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Shadcn/ui
* Redux
* React Hook Form

### Backend

* Node.js
* REST APIs

### Database

* PostgreSQL
* Prisma ORM

### Authentication

* Role-based access control
* Session/authentication mechanisms

### Deployment

* Vercel

---

## 🏗️ Application Architecture

The application follows a full-stack architecture connecting the frontend, backend and database.

```text
User
 ↓
Next.js / React
 ↓
Backend API
 ↓
Node.js
 ↓
Prisma
 ↓
PostgreSQL
```

The frontend provides the user interface and application interactions, while the backend handles application logic and API requests. Prisma provides structured communication with the PostgreSQL database.

---

## 🔄 Application Workflow

```text
User
 ↓
Authentication
 ↓
Dashboard
 ↓
Role-Based Access
 ↓
Application Module
 ↓
Backend API
 ↓
Database
 ↓
Response
```

---

## ⚙️ Getting Started

### Prerequisites

* Node.js
* npm
* PostgreSQL
* Git

### Installation

Clone the repository:

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
```

Navigate to the project:

```bash
cd <PROJECT-DIRECTORY>
```

Install dependencies:

```bash
npm install
```

Generate Prisma Client:

```bash
npx prisma generate
```

For development database migrations:

```bash
npx prisma migrate dev
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root.

Example:

```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
```

Use the actual variables required by your application.

**Never commit passwords, API keys, database credentials or other secrets to GitHub.**

---

## ▶️ Running the Application

Start the development server:

```bash
npm run dev
```

The application will normally run at:

```text
http://localhost:3000
```

For a production build:

```bash
npm run build
```

Then:

```bash
npm start
```

---

## ☁️ Deployment

The application is deployed on **Vercel**.

### Live Application

https://school-dashboard-kappa-three.vercel.app/

Production environment variables and database configuration are managed through the deployment environment.

---

## 🧩 Challenges & Solutions

### School-Specific Data Management

The system needed to ensure that records belonging to different schools remained properly associated.

**Solution:**
Implemented school-specific relationships and identifiers within the database structure.

### Student Registration

Student registration required proper validation, registration-number sequencing and uniqueness checks.

**Solution:**
Implemented frontend validation together with backend verification before creating student records.

### Frontend & Backend Communication

The application depends on communication between the frontend and backend services.

**Solution:**
Implemented REST API endpoints for application operations and database interaction.

### Responsive Design

The dashboard needed to work effectively across desktop, tablet and mobile devices.

**Solution:**
Used responsive layouts and modern UI components throughout the application.

---

## 🔒 Security

* Sensitive credentials are stored through environment variables.
* Secret keys are not committed to the repository.
* Authentication is handled at the application level.
* Role-based access restricts functionality according to user permissions.
* Database operations are handled through the backend.
* Production secrets are configured through the hosting environment.

---

## 📚 What I Learned

Building this project strengthened my practical experience with:

* Next.js
* TypeScript
* React
* PostgreSQL
* Prisma ORM
* REST API development
* Authentication and authorization
* Form handling and validation
* Responsive dashboard development
* Production deployment
* Environment configuration
* Frontend/backend debugging

---

## 🔄 Development Journey

This project represents the modern stage of my school management software development journey.

### 2022

**Java EE • JSF • MySQL • GlassFish**

↓

### 2026

**Next.js • TypeScript • Node.js • Prisma • PostgreSQL**

The project demonstrates my progression from traditional Java enterprise application development to modern full-stack web development.

---

## 🚀 Future Improvements

* Advanced reporting and analytics
* Expanded academic management
* Enhanced notification systems
* Parent and student portals
* Additional administrative automation
* Additional third-party integrations

---

## 📌 Project Status

**Production Deployment**

The application is currently available as a live web application.

---

## 👨‍💻 Author

### Adzua Terhemen Frank

**Full-Stack Software Developer**

I build modern web applications and business systems that solve real-world problems.

**GitHub:**
https://github.com/nels-frank

**LinkedIn:**
https://www.linkedin.com/in/adzua-frank-523302324/

**Email:**
[frankadzua@gmail.com](mailto:frankadzua@gmail.com)

**Phone:**
[phone number](+2347066652626, +2348154800458)


---

## 📄 License

This project is presented as a professional portfolio project.



