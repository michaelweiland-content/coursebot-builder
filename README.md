# ASU CreateAI CourseBot Builder Wizard

This is a static, GitHub Pages-ready wizard for helping ASU faculty and learning designers plan and build a Course Bot or Tutor Bot in CreateAI Builder.

## Files

- `index.html` is the entry point.
- `styles.css` contains ASU-aligned styling and accessibility-focused layout rules.
- `app.js` contains the wizard questions, CreateAI build guidance, local save behavior, and export tools.

## How to publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. In the repository settings, enable GitHub Pages from the main branch.
4. Open the Pages URL after GitHub finishes publishing.

## Privacy

The wizard stores answers only in the user's browser local storage. It does not send data to a server. Users can export a PDF record, a Markdown build package, or a JSON project file.

## Notes

This version includes RAG planning prompts but does not format RAG documents. A document formatting workflow can be added later.
