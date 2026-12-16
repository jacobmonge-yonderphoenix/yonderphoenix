# YonderPhoenix studio

Serve the repository root with `python3 -m http.server 8080` and visit http://localhost:8080/. Deploy to a static host with directory index support at the domain root.

The 12 static pages use the published site’s markup, Tailwind styles, images and Google Fonts. Edit each route’s index.html directly. Navigation and footer markup are repeated across pages. The posts are a snapshot of the public blog.

site.js handles the mobile menu, pricing FAQ, badge dismissal and contact form. The form opens an email draft with the visitor’s details. Sending requires a configured email client and confirmation. No backend, analytics or submission storage is included.
