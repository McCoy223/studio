# GradeWise Pro | Terminal Report Studio

A professional academic management system designed for high-fidelity report card generation and PDF export.

## 🚀 Hosting on the Web (GitHub + Firebase)

Since your code is now on GitHub, you can host it for free using **Firebase App Hosting**. This will automatically update your website every time you `git push`.

### Steps to Host:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. In the left menu, click **App Hosting**.
4. Click **Get Started** and connect your GitHub account.
5. Select your repository (`McCoy223/studio`).
6. Follow the prompts (use default settings).
7. Once finished, Firebase will give you a public URL (e.g., `gradewise-pro.web.app`).

---

## 🛠 Resolving Git Push Errors

### 1. Fixing "Email Privacy" Error (GH007)
If your push was rejected with **"push declined due to email privacy restrictions"**:
1. Go to your GitHub [Email Settings](https://github.com/settings/emails).
2. Uncheck the box: **"Block command line pushes that expose my email"**.
3. Run: `git push origin main`.

### 2. Fixing "No Tracking Information"
If you see **"fatal: the requested upstream branch does not exist"**:
- Run: `git push -u origin main`

---

## ✨ Key Features
- **Logo Upload:** Upload your school logo directly in the form.
- **Multiple Templates:** NTBA Official, Classic Professional, and Modern Minimalist.
- **Edit Mode:** Switch between "Edit" and "Preview" without losing data.
- **AI Recommendations:** Personalized study strategies for students.
- **Professional PDF Export:** Optimized for A4 paper with **5mm margins**.

## 📑 Exporting Instructions
1. Click **"Export as PDF"** to open the print dialog.
2. Set **Destination** to "Save as PDF".
3. Set **Paper Size** to "A4".
4. **IMPORTANT:** Enable **"Background Graphics"** in "More Settings" to ensure colors and logos appear.
