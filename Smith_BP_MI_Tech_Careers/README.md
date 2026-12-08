# Michigan Tech Careers

An ISYS 188 instructor demonstration for students comparing technology roles and preparing for internships in Michigan. The original Michigan Tech Career Explorer reports and CSV research supplied the topic, career descriptions, and directory data. This demo reorganizes that material into a complete Bootstrap website.

## Preview

Open this folder in VS Code and run Live Preview on `index.html`, or run `python3 -m http.server 8000` from the project folder and open `http://localhost:8000/`. An internet connection loads Bootstrap 5.3.8 from jsDelivr. The career planner runs entirely in the browser.

## Site map

| Page | Purpose |
| --- | --- |
| Home | Choose where to begin and open linked gallery illustrations |
| Career pathways | Compare roles, tools, coursework, and entry titles |
| Michigan employers | Browse Michigan employer examples and official career links |
| Workforce data | Interpret reported employment measures and their time periods |
| Internships | Research postings and organize an application search |
| Portfolio lab | Select a project and explain its value and evidence |
| Career planner | Turn role research into an on-page plan |
| Research resources | Follow source links and review image credits |

`index.html` is the entry point. Complete pages are in `pages/`, custom CSS in `styles/`, planner JavaScript in `scripts/`, gallery files in `images/`, and grading evidence in `documentation/`.

## Course learning outcomes

| Outcome | Evidence |
| --- | --- |
| Web Architecture | The browser requests the entry HTML from the server, follows relative links for site files, and requests Bootstrap from the CDN. The browser applies CSS to the HTML and executes the Bootstrap bundle and planner script. Relative paths preserve navigation when the site is hosted under a GitHub repository name. |
| Website Organization | The site map, shared menu, descriptive filenames, and separated folders show how a reader moves from exploration to a plan. |
| Website Development | The responsive grid and cards, semantic headings and lists, linked gallery, data tables, and working client-side form provide examples in HTML, CSS, and JavaScript. |
| Web Publishing | The project uses a static entry page and portable assets. Publish from the selected repository branch and root folder in Settings → Pages. Verify the repository and live site in a private window, then test the menu, gallery, and form again. This preview has no public deployment. |
| Web Design | Shared colors and navigation help readers orient themselves across pages. Cards support scanning role descriptions. Tables preserve row and column relationships, and their own scroll region protects the narrow layout. The form uses visible labels and moves focus to the result. |

## Testing

Preview through a local server. Check every page at desktop and mobile widths, including the Explore dropdown, gallery images, and horizontal employer table. On the planner, try missing required values, two checked tasks, a selected work arrangement, and a second submission. Compare the summary with the fields and check that markup entered as text is displayed literally. Verify the same paths again after publishing.

This is an instructor demo. AI involvement is recorded in `documentation/ai.docx`. See the [research resources page](pages/resources.html) for credits.
