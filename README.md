# Cashier System

A full-stack cashier and inventory management system designed to manage products, categories, stock, and sales operations.

## Project Overview

The Cashier System provides a backend API and frontend interface for managing a store's daily operations.

Main features:

* Product management
* Category management
* Inventory tracking
* Authentication and authorization
* Sales management
* Cashier workflow
* REST API integration

---

# Tech Stack

## Backend

* Python
* Django / Django REST Framework
* JWT Authentication
* PostgreSQL / SQLite

## Frontend

* React / Next.js
* JavaScript / TypeScript
* REST API integration

## Development Tools

* Git
* Docker
* PowerShell
* VS Code

---

# Project Structure

```
cashier_system_1/

├── backend/
│   ├── apps/
│   ├── manage.py
│   ├── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── package.json
│
├── README.md
├── .gitignore
```

---

# Authentication

The API uses JWT Bearer Token authentication.

Example request:

```
Authorization: Bearer <ACCESS_TOKEN>
```

---

# Product API

## Create Product

Endpoint:

```
POST /api/products/
```

Headers:

```
Authorization: Bearer <TOKEN>
Content-Type: application/json
```

Example body:

```json
{
    "name": "Laptop Lenovo",
    "description": "Core i5 Laptop",
    "price": 25000,
    "stock": 10,
    "category": "Electronics"
}
```

---

# Running Backend

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Start server:

```bash
python manage.py runserver
```

Backend runs on:

```
http://localhost:8000
```

---

# Running Frontend

Install packages:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

# Adding Products

Products can be added through:

* Frontend dashboard
* REST API
* PowerShell automation scripts

Example PowerShell automation:

```powershell
Invoke-RestMethod `
-Uri "http://localhost:8000/api/products/" `
-Method POST `
-Headers $headers `
-Body $body
```

---

# Git Workflow

Create branch:

```bash
git checkout -b feature/product-management
```

Commit changes:

```bash
git add .
git commit -m "Add product management feature"
```

Push:

```bash
git push origin main
```

---

# Future Improvements

* Barcode scanner integration
* Invoice generation
* Payment methods
* Sales reports dashboard
* User roles (Admin/Cashier)
* Docker deployment
* Cloud hosting

---

# Author

Cashier System Development Project
