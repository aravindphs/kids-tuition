---
description: How to deploy the BrightMinds website to GitHub Pages
---

To make your site live (e.g., `yourusername.github.io/kids-tuition`), follow these steps:

1.  **Create a New Repository on GitHub**:
    *   Go to [github.com/new](https://github.com/new).
    *   Name it `kids-tuition`.
    *   Make sure it is **Public**.
    *   **Do not** initialize with README, .gitignore, or License (since we have local files).
    *   Click **Create repository**.

2.  **Connect Local Repo to GitHub**:
    Copy the commands from the "...or push an existing repository from the command line" section. It usually looks like this:
    ```powershell
    git remote add origin https://github.com/YOUR_USERNAME/kids-tuition.git
    git branch -M main
    git push -u origin main
    ```
    *Run these commands in your terminal.*

3.  **Enable GitHub Pages**:
    *   Go to your repository **Settings** tab.
    *   Click **Pages** (on the left sidebar).
    *   Under "Build and deployment", set **Source** to `Deploy from a branch`.
    *   Under "Branch", select `main` and `/ (root)`.
    *   Click **Save**.

4.  **View Your Site**:
    *   Wait about 1-2 minutes.
    *   Refresh the Pages settings. You will see a link: `https://YOUR_USERNAME.github.io/kids-tuition/`.
