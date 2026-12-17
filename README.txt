BIZDIRECTORY - GITHUB PAGES SETUP (simple steps)

FILES: index.html, register.html, privacy.html, terms.html, contact.html, style.css, form.js, apps-script.gs

1) GITHUB: Repo mein yeh sab files (apps-script.gs ke bina bhi chalega) upload karo.
   Settings > Pages > Source: "Deploy from a branch" > main > /root > Save.
   Kuch minute baad site live: https://USERNAME.github.io/REPO/

2) GOOGLE SHEET: Naya Google Sheet banao (naam: Directory Data).

3) FORM DATA SAVE KARNA (zaroori, kyunke GitHub Pages sirf static hai):
   Sheet mein Extensions > Apps Script > apps-script.gs ka code paste karo > Save.
   Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone > Deploy.
   Jo URL mile usko form.js mein PASTE_APPS_SCRIPT_URL_HERE ki jagah paste karo.
   Phir form submit karke test karo: Sheet mein "Registrations" tab mein row aani chahiye.

4) BRACKETS BHARO (search karo "[" har file mein):
   [YOUR AGENCY NAME], [CITY], [EMAIL], [PHONE], [YOUR WHATSAPP], [DATE], [FREE LISTING ...] offer.

5) PRIVACY: Sheet sirf aap ke paas rahe. Sirf jahan consent_marketing = yes ho, unhi ko marketing/retargeting.

6) LIVE KARNE SE PEHLE: kisi local lawyer se privacy/terms ek baar dikha lo.
