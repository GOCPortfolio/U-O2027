# Miracle & Okenwa: wedding website

Live address once published: https://gocportfolio.github.io/U-O2027/

## Do these before sharing the link

### 1. RSVP, QR passes and gate check-in (10 minutes)
The script currently at your web app link has no code to answer requests, so **RSVPs will not work until you do this.**

1. Open (or create) the Google Sheet for RSVPs, then **Extensions > Apps Script**. It must be the project behind your existing link.
2. Delete what is there, paste all of `google-apps-script.gs`, and Save.
3. **Project Settings (gear) > Script Properties > Add property**: name `STAFF_PIN`, value: a 6-digit number only gate staff know.
4. **Deploy > Manage deployments > pencil icon > Version: New version > Deploy.** Keep *Execute as: Me* and *Who has access: Anyone*. This keeps the same link.
5. If your existing link came from a script not attached to a Sheet, create a new one from the Sheet instead, deploy it as a Web app, and paste the new link into `rsvp.endpoint` in `script.js`.
6. Submit a test RSVP on the site. Check the row appears in the **Guest List** tab, scan the QR with a phone, and check in with the PIN. Then delete the test row.

### 2. Publish on GitHub Pages
1. Unzip. Open https://github.com/GOCPortfolio/U-O2027, choose **uploading an existing file**.
2. Drag the **contents** of `wedding-site/` (not the folder itself) into the page, including the `assets` folder. Commit to `main`.
3. **Settings > Pages > Deploy from a branch > main / (root) > Save.** Wait a few minutes.

## Gate day
- Each pass works once on each day it covers. Scans before 31 December count for the Traditional, later ones for the Wedding.
- Staff scan a guest's QR with the phone camera. A page shows **VALID**, **ALREADY CHECKED IN**, **DECLINED** or **NOT FOUND**, with the name and number admitted.
- Staff enter the PIN once (the phone remembers it) and tap **Check in**. The time is written to the sheet.
- No camera? Open the web app link and type the code on the pass.
- Check-in needs mobile data at the gate. Print the Guest List tab as a backup.
- A pass shows the person replied; anyone with the site link can reply. Delete unwanted rows from the sheet and their pass turns NOT FOUND.

## Files
| File | What it is |
|---|---|
| `index.html` | Page structure and link preview tags |
| `script.js` | **All text and settings are in `CONFIG` at the top** |
| `styles.css` | Design and colours (variables at the top) |
| `qr.js` | QR generator by Kazuhiko Arase (MIT licence) |
| `google-apps-script.gs` | RSVP and check-in |
| `assets/` | Photos, flowers, rings, seal, music |

## Editing
Change text between quotes in `CONFIG`, save, and upload the file again. Names in the link preview and the no-JavaScript message are also in `index.html`.

**Still to fill:** both sets of parents (`bride.parents`, `groom.parents`), transport departure time, parking, accommodation, exact map pins (paste a Google Maps share link into `mapsUrl`).

**Photos:** `assets/photos/hero-1..3.webp` are the slider; `story-1..3` the story; `g01.webp` with `g01-sm.webp` (thumbnail) and so on the gallery. Replace a file keeping the same name.

**Invitation cards:** `invitations` in `CONFIG` holds the Traditional and Wedding cards. Change dates and venues there and in `event` and `venues`. Videos are in `assets/video/`.

**Flowers:** set `flowers` to `assets/florals.webp` for the blue version.

**Music:** replace `assets/music.mp3`. To compress: `ffmpeg -i song.mp3 -ac 1 -b:a 48k assets/music.mp3`. Only use music you have permission to publish.

## Link preview
The preview image is `assets/og-image-2.jpg`. If WhatsApp shows an old preview, share the link with `?v=2` on the end, or use the Facebook Sharing Debugger and press **Scrape Again**.

## Personal guest links
`https://gocportfolio.github.io/U-O2027/?guest=Aunty%20Grace` (spaces are `%20`, `&` is `%26`). `?nointro` skips the envelope.

## Other hosting
Netlify: drag the folder onto app.netlify.com/drop. Vercel: import the repository. Custom domain: add it in your host's settings, create the A and CNAME records it shows you, then update the four absolute addresses in `index.html` (canonical, og:url, og:image, twitter:image) and `share.url` in `script.js`.
