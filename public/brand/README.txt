CRESTORA DIGITAL — ORIGINAL LOGO DROP-IN DIRECTORY
===================================================

The original Crestora Digital logo files were not included in the workspace.
Per brand rules, the logo has NOT been redrawn, recreated, or recolored.

To activate the official Crestora Digital logo across the entire website:

1. Place the light-background version here:
   public/brand/crestora-logo-on-light.png   (or .svg)

2. Place the dark-background version here:
   public/brand/crestora-logo-on-dark.png    (or .svg)

3. Open src/data/brand.ts and set:
   logo.status = "supplied"
   (and update the file extension in lightSrc / darkSrc if using .svg).

Once updated, the BrandLogo component will automatically render the original
supplied logo artwork in the header, mobile navigation drawer, and footer
without any distortion or recoloring.
