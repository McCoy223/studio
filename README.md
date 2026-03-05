# GradeWise Pro | Terminal Report Studio

A professional academic management system designed for high-fidelity report card generation and PDF export.

## Resolving Git Push Errors

If you see the error **"fatal: the requested upstream branch 'origin/main' does not exist"**, follow these steps:

1. **Push and Set Upstream:**
   Run this command to upload your code and link it to GitHub for the first time:
   `git push -u origin main`

   *(If your main branch is named 'master', use `git push -u origin master` instead)*

2. **If that fails, check your remote connection:**
   `git remote -v`
   *(Ensure 'origin' points to your GitHub URL)*

3. **Force sync if necessary:**
   `git pull --rebase origin main`
   `git push origin main`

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
