# JavaScript-DOM---Ex3
# MobiWash Online Booking System 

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

--
