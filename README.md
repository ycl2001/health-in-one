# Health In One

Health In One is a front-end healthcare coordination prototype designed to improve the discharge communication process between hospitals, general practitioners, community clinics, and patients.

The prototype focuses on helping healthcare providers access patient information, manage discharge summaries, schedule follow-up appointments, and reduce communication gaps after a patient leaves the hospital.

---

## Problem Statement

When patients are discharged from hospital, important information is often delayed, incomplete, or difficult for different healthcare providers to access. This can create confusion for general practitioners, community clinics, and patients, especially when follow-up appointments, medication changes, and care instructions are not clearly communicated.

These gaps may lead to:

- Delayed follow-up care
- Missed appointments
- Medication misunderstandings
- Repeated manual communication between hospitals and clinics
- Increased pressure on healthcare staff
- Poor continuity of care for patients

Health In One explores how a shared digital dashboard could support smoother hospital-to-clinic coordination by centralising discharge information, appointment tracking, and patient care instructions in one place.

---

## Project Goal

The goal of Health In One is to create a clickable web prototype that demonstrates how healthcare teams can coordinate discharge care more clearly and efficiently.

This prototype is designed for academic project demonstration and focuses on user flow, feature interaction, and product concept validation rather than full backend functionality.

---

## Key Users

This prototype considers the needs of multiple healthcare stakeholders:

- Hospital doctors who prepare and update discharge summaries
- General practitioners who receive patient handover information
- Community clinic staff who coordinate follow-up care
- Patients who need clearer discharge instructions and appointment reminders

---

## Core Features

### 1. Patient Search

The patient search page allows healthcare staff to search for a patient using basic information such as patient name or patient ID.

This acts as the entry point into the system and helps users quickly access the correct patient record.

---

### 2. Patient Dashboard

The main dashboard provides a central view of the patient’s key information, including:

- Patient name and ID
- Age and medical condition
- Discharge date
- Hospital doctor
- GP or community clinic contact
- Follow-up priority level
- Recent discharge-related notifications

The dashboard is designed to help healthcare staff quickly understand the patient’s current care status.

---

### 3. Appointment Scheduling and Tracking

The scheduling feature allows staff to view available appointment times and create follow-up appointments.

This supports post-discharge coordination by helping clinics and GPs organise timely care after the patient leaves hospital.

Key functions include:

- Viewing physician availability
- Selecting a follow-up appointment time
- Creating or confirming appointments
- Tracking scheduled, pending, and recommended follow-ups

---

### 4. Discharge Summary Management

The discharge summary feature allows hospital and clinic staff to view and edit patient discharge information.

The prototype includes sections for:

- Diagnosis and treatment summary
- Medication changes
- Follow-up instructions

This feature is designed to reduce missing or unclear information during handover between hospital and community care providers.

---

### 5. Suggestor Mode

Suggestor Mode is a concept feature that provides recommended discharge notes based on patient treatment history.

In the prototype, Suggestor Mode supports:

- Suggested follow-up notes
- Discharge instruction prompts
- Error-checking support
- Highlighting incomplete or unclear medication information

This feature aims to reduce manual work for clinicians while improving the quality and consistency of discharge summaries.

---

### 6. Submission Check

The submission check feature highlights possible issues before a discharge summary is submitted.

For example, the prototype flags medication information that may require GP confirmation before final submission.

This helps prevent incomplete or risky discharge communication.

---

### 7. Digital Patient Card

The digital patient card provides a simplified patient information view.

It includes:

- Patient ID
- Medicare number
- Patient contact information
- Emergency contact
- Important notices
- Medication change reminders
- Follow-up requirements

This feature supports quick access to essential patient information during care coordination.

## Solution

Health in One centralises patient discharge information, appointment tracking, and follow-up instructions in one shared dashboard.

## Status

Health In One is currently a front-end prototype created for academic project demonstration.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React
- Framer Motion

## How to Run Locally

```bash
npm install
npm run dev
