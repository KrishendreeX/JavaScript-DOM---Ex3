# JavaScript-DOM---Ex3
# MobiWash Online Booking System - JS Login & Sidebar Module

## Project Overview
This project implements client-side interactivity for the MobiWash Online Booking System case study using vanilla JavaScript (ES6+). The main objective is to write a single, robust script (`main.js`) shared between `login.html` and `index.html` that manages basic authentication, error modal feedback, and an animated, responsive sidebar navigation toggle.

---

## Exercise Requirements & Deliverables

### 1. Login Form Validation & Authentication
* Intercepts form submission to prevent the default browser page reload.
* Validates credentials against hardcoded test values:
  * **Username:** `admin`
  * **Password:** `password123`
* Redirects successfully authenticated users to `index.html`.
* Wipes input parameters on failure and triggers the error feedback sequence.

### 2. UI Modal Management
* Ensures the validation error notification modal is hidden by default when the DOM finishes loading.
* Graphically exposes the modal wrapper (`display = "block"`) upon failed login attempts.
* Implements a dismissal hook to close the modal layout when a user clicks "TRY AGAIN".

### 3. Sidebar Navigation Toggle
* Smoothly transitions the navigation sidebar width between `50px` (closed default) and `272px` (open configuration).
* Rotates the structural toggle button (`.btn-toggle-nav`) exactly 90 degrees on state changes.
* Asynchronously fades text headers and anchor links in/out via opacity rules matching the sidebar expansion states.

---

## Directory Setup & Structure
The implementation strictly preserves the existing HTML structure and CSS classes. Files must be arranged in the following workspace hierarchy to ensure path resolution hooks operate smoothly:

```text
MobiWash/
│
├── login.html          # Authentication layout view
├── index.html          # Application core dashboard view
│
├── css/
│   └── style.css       # Layout rules and graphic presentation styles
│
└── js/
    └── main.js         # Interactivity script (Your code submission)