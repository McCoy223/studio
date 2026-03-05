# GradeWise Pro | Terminal Report Studio

A professional academic management system designed for high-fidelity report card generation and PDF export.

## Resolving Git Push Errors

### 1. Fixing "Email Privacy" Error (GH007)
If your push was rejected with **"push declined due to email privacy restrictions"**, follow these steps:

**Option A: Change GitHub Settings (Recommended)**
1. Go to your GitHub [Email Settings](https://github.com/settings/emails).
2. Uncheck the box that says **"Block command line pushes that expose my email"**.
3. Try pushing again: `git push origin main`.

**Option B: Use your GitHub-provided "noreply" email**
1. Get your noreply email from the GitHub [Email Settings](https://github.com/settings/emails) page (it looks like `ID+username@users.noreply.github.com`).
2. Run these commands in your terminal:
   `git config user.email "YOUR_NOREPLY_EMAIL_HERE"`
   `git commit --amend --reset-author`
   `git push origin main`

### 2. Fixing "Upstream Branch" Error
If you see **"fatal: the requested upstream branch 'origin/main' does not exist"**:
- Run: `git push -u origin main`

## Key Features
- **Logo Upload:** Upload your school logo directly in the form.
- **Multiple Templates:** Choose between NTBA Official, Classic Professional, and Modern Minimalist.
- **Edit Mode:** Switch between "Edit" and "Preview" without losing your data.
- **Professional PDF Export:** Optimized for A4 paper with **5mm margins** for a full-page professional look.

## Exporting Instructions
1. Click **"Export as PDF"** to open the print dialog.
2. Set **Destination** to "Save as PDF".
3. Set **Paper Size** to "A4".
4. **IMPORTANT:** Enable **"Background Graphics"** in "More Settings" to ensure colors and logos appear.
