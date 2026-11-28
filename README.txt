BOBII ALKALINE CONSTRUCTION & TRADING - WEBSITE
================================================

Open index.html in a browser to view the site. Keep all files and folders together.

STILL NEEDED FROM THE COMPANY
1. LOGO: save the official logo as images/logo.png (any size, PNG with
   transparent background works best). It appears in the header and footer
   automatically. Until then only the company name shows.
2. FORM DESTINATION: open data/site-data.js and paste a form address into
   formEndpoint (e.g. a free Formspree form created with bobiialkaline@gmail.com).
   Until this is set, the quote form does NOT send; it tells the visitor and
   offers a "send by email" button instead. It never shows a false success.
3. WHATSAPP: the floating button is connected to 0545793276 (set in
   whatsappNumber in data/site-data.js as '233545793276'). To change the
   number, edit that one line (country code, no + or spaces).
4. REAL PHOTOS: the images are illustrations, labelled "Illustrative image".
   To replace one, copy your photo into images/, then edit its entry in
   data/site-data.js (image, alt, title, location, description) and delete the
   line  illustrative: true . You can add or remove entries freely.
   HOME PAGE BACKGROUND: save your photo as images/hero.jpg (replace the
   existing file). On desktop it sits behind the headline; on phones it shows
   across the top and fades into white (see the .hero rules in styles.css,
   the desktop one near the top and the phone one under @media (max-width: 640px)).
   The About image is images/about.svg; replace it with a real photo too
   (update the file name in index.html if you use .jpg).

WHAT IS EDITABLE WITHOUT CODE
Only the gallery and settings (data/site-data.js). There is no admin dashboard
on this static site. Contact details are in index.html. A CMS could be added
later if the company wants staff to edit content through a login.

FILES
index.html        page content
styles.css        all styling (colours are at the top)
script.js         menu, gallery, lightbox, form
data/site-data.js settings and gallery
images/           illustrations (and logo.png when you add it)

FAVICON (browser tab icon)
A simple placeholder icon (gold "B" on navy) is included: images/favicon.svg,
favicon.png and apple-touch-icon.png, linked in the <head> of index.html.
To use the real logo, replace those three files with square versions of it
(favicon.png 512x512, apple-touch-icon.png 180x180) keeping the same names.

CEO NAME ON THE HOME IMAGE
The CEO's name sits on the hero photo (bottom right on computers, left side on
phones). It is the <p class="hero-caption"> line inside the hero section of
index.html. Make sure the hero photo really shows the CEO; if not, edit or
delete that line.

FASTER IMAGES
- Save photos as JPG or WebP, hero about 1920px wide (under 300KB), gallery
  photos about 1200x800 (under 300KB).
- Optional: give a gallery entry a small  thumb: 'images/xyz-small.jpg'
  (about 600px wide) in data/site-data.js so the grid loads the small copy.
- Hero photo: keep the file name images/hero.jpg (it is preloaded in the
  <head>). If you use a different name, change it in index.html (preload line)
  and in styles.css (the two .hero rules).
