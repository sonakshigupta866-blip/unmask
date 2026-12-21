# Deployment guide

## A. Live site on GitHub Pages (free, ~5 minutes, no AWS needed)

1. Create a **public** repository named `unmask` at https://github.com/new. Don't add a README.
2. Upload the code using either option:
   - **Web upload:** on the empty repo page, click **"uploading an existing file"**, drag in the *contents* of the `unmask` folder (`frontend`, `backend`, `docs`, `tests`, `index.html`, `README.md`, …), then click **Commit changes**.
   - **Git CLI:**
     ```bash
     cd unmask
     git init && git add . && git commit -m "Unmask: explainable AI deception detection"
     git branch -M main
     git remote add origin https://github.com/<your-username>/unmask.git
     git push -u origin main
     ```
3. In the repo, go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: `main`**, **Folder: `/ (root)`**, and click **Save**.
4. Wait about a minute and refresh the Pages settings page. It shows **"Your site is live at `https://<your-username>.github.io/unmask/`"**.
5. Edit the `🔗 Live app` line at the top of `README.md` and paste that URL.

Check it: the status pill should say **"In-browser engine · private, nothing uploaded"**, and **Red Team Lab → Run all attacks** should report **11 / 11**.

**Troubleshooting**
- *404 right after enabling Pages:* wait 1–2 minutes. Also check that `index.html` is at the top level of the repo, not inside an extra `unmask/` folder.
- *Sample images don't load:* make sure `frontend/samples/` was uploaded.

## B. Optional: AWS AI backend (Bedrock + Rekognition)

Requires an AWS account. In the AWS Console, switch to region **us-east-1** and open **CloudShell**:
```bash
git clone https://github.com/<your-username>/unmask.git && cd unmask
chmod +x deploy.sh && ./deploy.sh
```
This deploys Lambda, API Gateway, Bedrock and Rekognition access, plus an S3 + CloudFront copy of the site, and prints `ApiUrl`. To connect GitHub Pages to it, change `frontend/config.js` to `window.UNMASK_CONFIG = { apiUrl: "<ApiUrl>" };` and commit.

If you get `AccessDeniedException`, enable **Amazon Nova Lite** in the Bedrock console. To remove everything: `./deploy.sh --destroy`.
