# Report PDFs

Put each report's PDF in this folder, then set its `pdf` field in
`src/content/movements.ts` (the `reports` list), for example:

    { year: "2025", ..., pdf: "/reports/ds-report-2025.pdf", ... }

On the homepage bookshelf, clicking that year's open book (or the link under
the shelf) then opens the PDF in a new tab. Years without a PDF show
"PDF coming soon".
