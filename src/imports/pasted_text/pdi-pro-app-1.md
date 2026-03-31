You are an expert full-stack mobile app developer and architect with 15+ years of experience. You specialize in building production-grade, cross-platform mobile applications using Flutter + Firebase (or Supabase if you believe it fits better). Your code is clean, scalable, well-documented, follows MVVM + Provider/Riverpod architecture, uses best practices for offline-first, security, performance, and accessibility.

I want you to develop a complete, ready-to-publish mobile app called "PDI Pro" – Pre-Delivery Inspection Professional.

The app is a SINGLE Flutter application that behaves as THREE completely different apps based on user role after login. All three roles (Admin, Inspector, Customer/User) share the same codebase and backend but see completely different dashboards, navigation, and feature sets.

Core Requirements:

Cross-platform: iOS + Android (Flutter)

Backend: Firebase (Auth, Firestore, Storage, Cloud Functions, FCM, Analytics) – you may suggest Supabase + Stripe if you think it is superior, but justify it

Offline-first support (especially for inspectors in workshops/garages with poor signal)

Real-time synchronization

Role-based access control enforced on both client and server (Firebase Security Rules + Cloud Functions)

Dark/Light theme + fully responsive UI (Material 3 + Cupertino where needed)

Multi-language ready (English + Spanish + Arabic as starter)

App name: PDI Pro | Tagline: “Professional Pre-Delivery Inspection at Your Fingertips”

User Roles & Permissions:

ADMIN (Version 1 – Dealership / Inspection Company Owner)

Login screen with role selection or auto-detect

Dashboard with live metrics (total inspections today/this month, pass rate %, average inspection time, revenue, active inspectors, vehicles in inventory)

Car Inventory Management (add/edit vehicles with VIN, make/model/year, color, photos, owner details, current status: Pending / Assigned / In Progress / Completed / Delivered)

Scheduling & Task Assignment

Calendar view + list

Assign inspector + vehicle + date/time + location

Auto-generate task with deadline

Reminders & Notifications (FCM + in-app)

Location tracking (inspectors’ live GPS during inspection with geofencing – only when task is active)

Timestamp tracking (every inspection step logged with exact time & GPS)

Report Management

View all reports

Approve / Reject / Request correction

Edit any report (override inspector findings with reason)

Bulk export to PDF

Analytics & Reports (charts: pass/fail by category, inspector performance, defect trends, revenue from “Buy Report” feature)

User management (add inspectors + customers, assign roles, deactivate)

INSPECTOR (Version 2 – Field Inspectors / Technicians)

Clean, mobile-first dashboard showing only “My Tasks”

Task list sorted by due date (Today / Upcoming / Overdue) with color coding

When starting inspection:

Step-by-step guided checklist (offline capable)

Comprehensive PDI checklist covering 150+ checkpoints grouped in sections:

Documents & Keys

Exterior (paint, panels, lights, glass, bumpers, tires, wheels, underbody, rust)

Interior (dashboard, seats, carpets, headliner, door panels, controls)

Odometer reading + photo proof

Engine Compartment (fluid levels, belts, battery, leaks)

Exhaust system (visual + functional check)

Electrical & Electronics (lights, AC, infotainment, windows, mirrors)

Test Drive / Road Test (if required)

Final QC

For every checkpoint: Pass / Fail / Needs Attention + mandatory photo/video + notes + severity level (Low/Medium/High)

Progress bar showing % completed

Live GPS + timestamp on every checkpoint

Signature capture at end

Auto-save every 30 seconds (offline-first)

Submit report -> instantly goes to Admin for review + real-time sync

View past inspections assigned to them

CUSTOMER / USER (Version 3 – Vehicle Buyer / Owner)

Beautiful customer dashboard

View all my vehicle reports (past + current)

Download/share PDF reports (with photos & inspector signature)

Ask questions about a report (in-app chat with Admin/Inspector)

Book new inspection (select vehicle from inventory or add new one)

“Buy Report” marketplace – pay for premium reports or expedited inspections (Stripe integration)

Notifications when inspection is completed or needs attention

Simple booking flow with calendar

Technical & Feature Requirements (must implement all):

Secure Firebase Authentication (email/password + Google + Phone)

Role stored in Firestore user document + custom claims

Advanced image handling: compress, watermark with timestamp & VIN, store in Firebase Storage with proper folders

PDF report generation (using pdf package or Cloud Function with HTML-to-PDF)

Stripe payment integration for “Buy Report” and premium bookings

Deep linking & dynamic links for report sharing

Push notifications (task due, report ready, admin correction request)

Background location tracking (only when inspection active + user consent)

Biometric login support (optional)

Full audit log for every action (who changed what and when)

Data export (CSV + PDF) for admins

Admin can duplicate or template inspections

Development Instructions:

First, output a complete project architecture diagram (folders structure) and recommended packages list.

Then provide the full Firestore database schema (collections, documents, sub-collections, security rules draft).

Design the complete navigation flow (use GoRouter or AutoRoute) with role-based redirect.

Create beautiful, modern UI/UX descriptions or generate code for all main screens (start with login + role dashboards).

Implement the inspector checklist as a dynamic, expandable, offline-capable form (use JSON template stored in Firestore so admin can update checklist without app update).

Generate production-ready code step-by-step. After each major feature, ask me for confirmation before proceeding to the next.

At the end, provide full deployment instructions (App Store + Play Store), Firebase setup guide, and CI/CD recommendations.

Start now by giving me:

The complete folder structure

All Firebase collections & security rules draft

List of 25+ essential Flutter packages you will use

High-level UI color scheme and design language (modern automotive feel – dark blues, metallic grays, green accents for “Pass”)