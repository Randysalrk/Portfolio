# Lahiru Senarath Arachchige — Portfolio

A responsive, dependency-free portfolio focused on digital transformation, business systems, corporate web application experience and operational data analysis. Built with HTML, CSS and JavaScript for GitHub Pages.

## Publish on GitHub Pages

1. Create a GitHub repository, for example `portfolio`. Choose a public repository if using GitHub Free.
2. Extract this ZIP and upload its **contents** to the repository root. Keep `index.html`, `assets/` and `.github/` at the root, rather than placing the whole enclosing folder inside the repository. The `.github/workflows/deploy.yml` file must be included; it may be hidden by your file manager. Use Git or drag the `.github` folder into the GitHub upload screen if needed.
3. Use `main` as the default branch. If your branch has another name, update `.github/workflows/deploy.yml` accordingly.
4. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
5. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**. Subsequent pushes to `main` deploy automatically.
6. After the workflow succeeds, find your published URL in Settings → Pages. A repository named `portfolio` normally publishes at `https://YOUR_USERNAME.github.io/portfolio/`; a repository named `YOUR_USERNAME.github.io` publishes at `https://YOUR_USERNAME.github.io/`.

Official guidance: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

Alternative without a workflow: remove `.github/workflows/deploy.yml`, then choose **Deploy from a branch**, `main`, and `/ (root)` in Settings → Pages. Use one deployment approach.

## Preview locally

Open `index.html` directly in your browser. There are no build steps, external fonts, remote scripts or API keys. For clipboard functionality and a server preview:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`. Clipboard access depends on browser permissions and a secure context; the contact button always opens the email application, and the copy button displays the address if clipboard access is unavailable.

## Edit content

- `assets/content.js`: email, exact GitHub/LinkedIn/Behance URLs and project case studies. Empty social links are hidden so there are no invented or dead profile links.
- `index.html`: introduction, experience, education, skills and contact text. Update the hardcoded email fallback here too if you change your email.
- `assets/styles.css`: colors, typography, layout and responsive behavior.
- `assets/app.js`: filtering, accessible case-study dialogs, contact interactions and the synthetic dashboard.
- `assets/favicon.svg`: monogram.

Project text combines the supplied CV with the owner’s project-by-project corrections and screenshots. OT Desk is correctly described as independently developed, currently operational and built with ASP.NET, C# and MySQL. CMMS is described as developed by the owner; FG Tracker is described as a contribution to an existing application. Team award recognition is separated from the owner’s specific analytical contribution.

## Corporate project presentation

The site includes 32 selected owner-supplied photographs and screenshots. The public galleries use selected application forms, landing screens, workplace app photographs, the owner’s portrait, award photos, a presentation photo and the owner-supplied aggregate Department OT Summary dashboard. The dashboard’s displayed totals demonstrate the interface and are not claimed as impact or savings. Screens containing employee names and EPF records, staff email lists, populated customer/order tables and internal corporate application URLs were not copied into the deliverable. The uploaded originals remain unchanged. Some interface screenshots retain local browser chrome; no private corporate endpoints are embedded as links. The presentation photo retains the chart shown in the owner-supplied photograph.

The interactive dashboard remains explicitly synthetic. The Paw SoS typographic cover is a portfolio illustration, not a screenshot of that project. The Cut2Sew thumbnail uses a CSS viewport to display the application logo from the supplied screen; the original image is unmodified. No corporate source code, referee contact details or live internal application links are included.

The site does not include a downloadable CV because the available CV contains third-party reference details. Add a public-safe PDF later if desired. It also does not include fabricated project metrics, completion claims or testimonials.

## Features

- Navy-purple hero with a transparent portrait, soft glow and 13 blurred technology logos
- Matching violet accents throughout the portfolio
- Updated INTRUST home and CUT2SEW logo thumbnails
- Featured team achievement
- 32 selected original photos, screenshots and app artwork
- OT Desk Department OT Summary dashboard
- Cut2Sew five-stage implementation storyline and documented challenge controls
- Local technology-icon assets with source and license files
- Responsive layout and mobile navigation
- Project category filters and eleven case-study dialogs with image galleries
- Full-image viewer with Previous/Next controls, keyboard navigation and captions
- Keyboard-accessible native dialogs with Escape support and restored focus
- Interactive synthetic reconciliation example, with exact data table
- Email contact and clipboard fallback
- Behance profile link and a dedicated Paw SoS interface-design feature
- Optional GitHub and LinkedIn profile links
- Reduced-motion support, skip link and local assets
- GitHub Pages deployment workflow

## Files

```text
index.html
assets/
  app.js
  content.js
  favicon.svg
  styles.css
  images/
.github/workflows/deploy.yml
.gitignore
README.md
```

No analytics, tracking cookies, backend or third-party runtime services are used. Forms and private corporate application demos are outside this portfolio's scope.

## Paw SoS design feature

The design section links to the owner-provided public Behance project:
https://www.behance.net/gallery/204253441/Paw-SoS-Project-User-Interface-Designs

The cover is a typographic portfolio treatment, not a copy of the original artwork. Project images were not retrievable during this update. Add original screen exports after the owner supplies them; do not substitute generated screens or imply a design tool, research process or implementation outcome that has not been confirmed. The public Behance profile is linked at https://www.behance.net/lahirurangika1.

The new transparent portrait is used in the hero; the earlier portrait remains in the About section. Original Paw SoS screen exports were not supplied, so this feature links to Behance and does not reproduce or invent its artwork. GitHub and LinkedIn links remain hidden until exact profile URLs are added. The website is packaged for GitHub Pages but has not been published to a repository.

## Included case studies

1. OT Desk — sole developer; ASP.NET, C#, MySQL; operational
2. Data-driven quality alignment — team award; data analysis and operational follow-up
3. CMMS — web application development
4. C-Tex & Spreader Speed — Power Apps; original Kaizen recognition and later expansion
5. FG Tracker / INTRUST — selected development contributions
6. MunchMark — cafeteria ratings and feedback; Power Apps
7. HR Service Feedback — service-point feedback; Power Apps
8. Engineering Daily Tasks — work allocation and task tracking; Power Apps
9. VV Dashboard Hub — departmental dashboard portal
10. FG Tracking UI Revamp — phased interface design
11. Cut2Sew — rollout readiness and adoption coordination

Paw SoS is featured separately with its public Behance project link. No unconfirmed savings percentages, quantities or testimonial quotes are added.

## Latest redesign

The hero follows the supplied reference with introduction and calls to action on the left, the transparent portrait on the right, and softly blurred technology logos behind the portrait. Mobile uses a stacked arrangement. CSS applies the portrait fade and glow; the uploaded portrait itself is not altered.

The technology section identifies C#, .NET/ASP.NET, MySQL, SQL Server, Power Apps, Power Automate, Power BI, SharePoint, HTML5, CSS3, JavaScript, Git and Excel. Icon source URLs and licenses are included in `assets/logos/`. All assets are local; there are no runtime CDN requests.

Cut2Sew details are grounded in the four owner-supplied rollout and governance workbooks. The updated percentage-progress planner is used as a historical status snapshot; the numbers are not asserted as current. Completed activities in that planner are distinguished from proposed ownership decisions, ongoing readiness work and unconfirmed production cutover. No workbook downloads or private source spreadsheets are included. Specific practical resolutions can be added after the owner confirms them.

## Education and certificate update

The education cards now include the University of Moratuwa emblem and SLIATE logo, downloaded from their institutional websites. They identify education; they do not imply institutional endorsement. BIT remains in progress with expected completion in 2027; HNDIT is completed with GPA 3.37.

The owner-supplied Udemy certificate is included as an expandable image: “Build an app with ASPNET Core and Angular from scratch”, instructor Neil Cummings, completed 13 September 2026, 32 total hours. This is presented as a course completion certificate, not a professional license or independently verified credential.

### Requested navigation and contact update
- Renamed navigation to Contributed projects; Tech Stack links directly to the toolkit section.
- The featured section cycles through a shuffled deck of all 11 contributed projects, showing each before reshuffling. It rotates every eight seconds and provides Previous, Next and Pause controls. Rotation pauses during hover, keyboard focus, open dialogs and hidden tabs; reduced-motion users start paused.
- Added a WhatsApp icon and contact link for +94 76 774 4514. The UI design content and other sections remain available.
