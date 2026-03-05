# GradeWise Pro | Terminal Report Studio

A professional academic management system designed for high-fidelity report card generation and PDF export.

## Resolving Git Push/Pull Errors

If you see the error **"There is no tracking information for the current branch"** or **"Can't push refs to remote"**, run these commands in your terminal:

1. **Link your branch to GitHub:**
   `git branch --set-upstream-to=origin/main main`
   *(If your main branch is named 'master', use 'master' instead of 'main')*

2. **Pull latest changes:**
   `git pull --rebase origin main`

3. **Push your changes:**
   `git push origin main`

## Key Features
- **Logo Upload:** Upload your school logo directly in the form.
- **Multiple Templates:** Choose between NTBA Official, Classic Professional, and Modern Minimalist.
- **A4 PDF Export:** Optimized for standard A4 paper with professional 5mm margins.
- **State Persistence:** Data is preserved when switching between "Edit" and "Preview" modes.

## Exporting Instructions
1. Click **"Export as PDF"** to open the print dialog.
2. Set **Destination** to "Save as PDF".
3. Set **Paper Size** to "A4".
4. Enable **"Background Graphics"** in "More Settings" to ensure colors and logos appear.