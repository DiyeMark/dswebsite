# Report PDFs

Put each report's PDF in this folder and its first page, as a JPG about
480 px wide, in `covers/`. Then set the `pdf` and `cover` fields in
`src/content/movements.ts` (the `reports` list), for example:

    { year: "2025", ..., pdf: "/reports/ds-report-2025.pdf", cover: "/reports/covers/ds-report-2025.jpg", ... }

Set the book's `color` to the colour of the cover's left edge, so the spine
matches the cover when the book turns.

Keep PDFs small (under about 10 MB); they are read in the browser as a
flipbook. Ghostscript can shrink them:

    gs -q -dNOPAUSE -dBATCH -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook \
      -dColorImageResolution=110 -dGrayImageResolution=110 \
      -sOutputFile=small.pdf original.pdf

The cover can be made from the PDF with:

    pdftoppm -f 1 -l 1 -r 50 -jpeg -singlefile ds-report-2025.pdf covers/ds-report-2025

Years without a PDF show "PDF coming soon".
