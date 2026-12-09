# The Little Book Archive

A lightweight, mobile-first static companion website for physical books exchanged during a book party. Each book carries a QR code pointing to its own page in `books/`.

## Project Structure

```text
the-little-book-archive/
├── index.html                        # Archive catalog landing page
├── books/
│   └── dompet-ayah-sepatu-ibu.html   # Book No. 001 (QR destination)
├── assets/
│   ├── css/
│   │   └── archive.css               # Shared vintage parchment design system
│   └── js/
│       └── archive.js                # Shared data hydration & interactions
└── README.md
```

## Editing a Book Page or Adding Your Letter

Open `books/dompet-ayah-sepatu-ibu.html` and scroll to the `window.BOOK_DATA` block at the bottom:

- **Replace the cover image**: Update `coverUrl` with a new image URL or a relative path such as `../assets/covers/001.jpg`.
- **Add your personal letter**: Change `isPlaceholder: true` to `isPlaceholder: false`, and add your paragraphs to `paragraphs: [ "First paragraph...", "Second paragraph..." ]`.

## Adding More Books

1. Duplicate `books/dompet-ayah-sepatu-ibu.html` (for example, `books/your-next-book.html`).
2. Update `window.BOOK_DATA` with the new book's details.
3. Add a card linking to it in `index.html`.
4. Generate a QR code pointing to `https://<your-username>.github.io/<repo-name>/books/your-next-book.html`.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
