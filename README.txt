Jabroni Voice Changer PWA fix - jabronigabaroni.com

Upload ALL files in this zip to the ROOT of the jabronigabaroni.com GitHub repo (same repo/route as the last jabronigabaroni.com upload): github.com in the browser, open the repo, Add file, Upload files, drag every file in (index.html, manifest.webmanifest, sw.js, the four icon PNGs, CNAME, README.txt), Commit changes. Delete nothing; same-name files overwrite.

Why: the old bundle shipped only index.html, so /manifest.webmanifest and /sw.js 404d and Chrome never offered Install. These root files fix that. After committing, wait a minute for GitHub Pages, open jabronigabaroni.com on the phone, tap "Install the app".
