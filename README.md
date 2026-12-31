# A Letter Before the New Year

A polished, mobile-first interactive New Year apology and greeting website built with HTML, CSS, Vanilla JavaScript, and Canvas.

## Edit the letter

Open `js/letter.js` and edit the `LETTER.paragraphs` array and `signatureLabel`. Replace `[Your Name]` in the signature block with the sender's name.

## Optional music

Place an original or licensed instrumental at:

`assets/audio/background-music.mp3`

The page remains fully usable if that file is unavailable.

## Run locally

Use a local web server rather than opening `index.html` directly:

```powershell
cd a-letter-before-2027
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages

1. Create a GitHub repository and push this project folder.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the branch and `/ (root)` folder.
5. Save and wait for GitHub to publish the HTTPS URL.

All stylesheet, script, and audio paths are relative, so the site can also run from a GitHub Pages subdirectory.
