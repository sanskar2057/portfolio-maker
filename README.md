````md
# Madhusudan Pokharel Portfolio

A modern personal portfolio and CMS website for **Madhusudan Pokharel**, a Food Technology professional focused on **QA/QC, food safety, GMP, HACCP, ISO systems, audits, documentation, and production operations**.

This project includes a fully responsive public portfolio website and a protected admin CMS for managing portfolio content dynamically.

---

## Overview

The portfolio website is designed to showcase:

- Professional profile
- Work experience
- Skills
- Education
- Certifications
- Projects
- Blogs
- Resume
- Contact information

The admin CMS allows authenticated users to manage all portfolio content without editing code manually.

---

# Features

- Responsive portfolio website
- Firebase Authentication for admin login
- Protected admin CMS
- Firestore-powered CMS
- Cloudinary image uploads
- Cloudinary PDF resume uploads
- Blog management system
- Rich text editor using CKEditor 5
- CKEditor image upload support
- Editable primary and secondary theme colors
- Dynamic experience section
- Dynamic skills section
- Dynamic projects section
- Dynamic certifications section
- Dynamic education section
- SEO metadata support
- Open Graph support
- Twitter card support
- Resume download support

---

# Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Firebase Authentication | Admin authentication |
| Cloud Firestore | Portfolio CMS database |
| Cloudinary | Image and PDF uploads |
| CKEditor 5 | Rich text editor |
| React Colorful | Theme color picker |

---

# Project Structure

```txt
app/
  admin/
    login/
      page.tsx
    page.tsx
    rich-text-editor.tsx

  layout.tsx
  page.tsx
  globals.css

lib/
  firebase.ts
  portfolio.ts
  cloudinary.ts

public/
  favicon.svg
  madhusudan.jpeg
  madhusudan-resume.pdf
````

---

# Environment Variables

Create a `.env.local` file in the project root.

Copy the values from `.env.example`.

```env
# Firebase web app configuration
# Get these values from:
# Firebase Console → Project Settings → General → Your Apps

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

# Cloudinary configuration
# Get cloud name from Cloudinary Dashboard
# Create unsigned upload preset from:
# Settings → Upload → Upload Presets

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=
```

---

# Firebase Setup

## 1. Create Firebase Project

Create a Firebase project from:

```txt
https://console.firebase.google.com/
```

---

## 2. Add Web Application

Go to:

```txt
Project Settings → General → Your Apps
```

Add a new web app and copy the Firebase configuration values.

---

## 3. Configure Environment Variables

Paste Firebase values into:

```txt
.env.local
```

---

## 4. Enable Authentication

Go to:

```txt
Firebase Console → Authentication → Sign-in Method
```

Enable:

```txt
Email/Password
```

---

## 5. Create Firestore Database

Go to:

```txt
Firebase Console → Firestore Database
```

Create a new database.

---

## 6. Add Admin User

Create an admin user from Firebase Authentication using Email/Password sign-in.

---

# Firestore Rules

Use these Firestore rules during development:

```txt
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /portfolio/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }

  }
}
```

This allows:

* Public users to read portfolio data
* Only authenticated users to update CMS content

---

# Cloudinary Setup

## 1. Create Cloudinary Account

Create account from:

```txt
https://cloudinary.com/
```

---

## 2. Get Cloud Name

Copy your Cloudinary cloud name from the dashboard.

---

## 3. Create Upload Preset

Go to:

```txt
Settings → Upload → Upload Presets
```

Create an unsigned upload preset.

---

## 4. Add Environment Variables

Add Cloudinary values inside:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

---

# Installation

Install dependencies:

```bash
npm install
```

---

# Run Development Server

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

# Admin CMS Routes

## Login Page

```txt
/admin/login
```

## Admin Dashboard

```txt
/admin
```

Only authenticated Firebase users can access the admin CMS.

---

# Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

---

# Production Build

Create production build:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

---

# Deployment

This project can be deployed easily on:

* Vercel
* Netlify
* Firebase Hosting

---

## Vercel Deployment

1. Push project to GitHub
2. Import project into Vercel
3. Add environment variables
4. Deploy project

Add environment variables from:

```txt
Vercel Dashboard → Project → Settings → Environment Variables
```

---

# SEO Metadata

The project includes:

* Open Graph metadata
* Twitter card metadata
* SEO-friendly metadata
* Dynamic page titles
* Canonical URLs

Configured in:

```txt
app/layout.tsx
```

---

# Admin CMS Features

The admin CMS supports:

* Profile editing
* Theme customization
* Blog management
* Rich text editing
* Image uploads
* Resume uploads
* Experience management
* Skills management
* Certifications management
* Projects management
* Education management

---

# Portfolio Owner

## Madhusudan Pokharel

QA/QC & Production Officer
Kathmandu, Bagmati, Nepal

### Contact

```txt
Email: msnpkrl@gmail.com
Phone: +977-9848683601
```

LinkedIn:

```txt
https://www.linkedin.com/in/madhusudan-p-60b0082a5/
```

---

# Notes

* Do not commit `.env.local`
* Keep Firebase keys inside environment variables
* Use Firebase Authentication to protect admin routes
* Use Cloudinary unsigned upload preset only for this project
* Portfolio data is stored inside:

```txt
portfolio/main
```

inside Firestore.

---

# License

This project is intended for personal portfolio use.

```
```
