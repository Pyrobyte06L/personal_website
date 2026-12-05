# T2. Content, Privacy and Ethical Review

Document version: 1.0 — 2026-12-05

---

## 1. Content inventory

All texts exist in four language versions: Kazakh (kk), Russian (ru), English (en) and French (fr). The English text is the source; other versions are translations reviewed by the owner (see §5 for translation risks).

| ID | Item | Page | Source | Owner | License / permission |
|---|---|---|---|---|---|
| C-01 | Introduction and short bio | Home | Written by the owner with AI assistance; facts from the owner | Miroslav Sklyar | Own content |
| C-02 | KBTU, School of Information Technology and Engineering, major Computer Systems and Software, 2024–2028 (expected), 3rd year | Education | Official transcript | Miroslav Sklyar | Own content (no university logo used) |
| C-03 | High school: Gymnasium No. 4 named after A. S. Pushkin, Almaty; chemistry–biology profile class; class of 2024 | Education | Owner | Miroslav Sklyar | Own content |
| C-04 | Learning portfolio: completed, current and planned subjects with descriptions | Education | Official transcript and working curriculum (used as a source only, not published) | Miroslav Sklyar | Own content (descriptions written for the site, not copied from syllabi); no grades, GPA or scans |
| C-05 | Experience: Software Engineer Intern at Bastau (Dec 2025 – Feb 2026), Bastau Hackathon winner | Projects | Owner's CV | Miroslav Sklyar | Own content; company named as a public fact, no logo |
| C-06 | Projects: KBTU Study Hub, Bank Marketing Classification, SignText (in progress), Research University System | Projects | Owner's CV and GitHub | Miroslav Sklyar (team projects credited as team work) | Own content; links to own public repositories |
| C-07 | Achievements: Bastau Hackathon win; KBTU OPEN 2026 (spring and autumn, participant); city English olympiad at Haileybury Almaty (participant); robotics summer camp (Arduino); Alliance Française course certificates up to B1 | Activities | Owner | Miroslav Sklyar | Own content; certificates are mentioned only, no scans published |
| C-08 | Extracurricular: Mountain Kings hiking club | Activities | Owner | Miroslav Sklyar | Club named as a public fact; no photos or names of other members |
| C-09 | Hobbies: gym, boxing, chess, video games, guitar, hiking, skiing; previously swimming and tennis | Activities | Owner | Miroslav Sklyar | Own content |
| C-10 | Plans: master's degree in France, then ML Engineer / Data Scientist | Plans | Owner | Miroslav Sklyar | Own content |
| C-11 | Contact links: GitHub, LinkedIn, e-mail (revealed on click) | Contact | Owner | Miroslav Sklyar | Own accounts |
| C-12 | Privacy statement | Privacy | Written for the site | Miroslav Sklyar | Own content |
| C-13 | Icons | All | Hand-drawn SVG icons in `src/components/Icons.tsx` (no brand logos) | Miroslav Sklyar | Own content (MIT with the code) |
| C-14 | Fonts | All | Inter, Noto Serif, JetBrains Mono via Fontsource (self-hosted, no Google Fonts requests) | Rasmus Andersson; Google (Noto); JetBrains | SIL Open Font License 1.1 |
| C-15 | Photographs | — | None used | — | — |

No information or photographs about other people are published, so no third-party permission is required.

## 2. Classification of personal details

| Detail | Classification | Reason |
|---|---|---|
| Full name | Public | Identity of the site owner |
| City (Almaty) | Public | General location only |
| University, major, study years | Public | Required content |
| High school name, profile class, graduation year | Public | Required content |
| Student ID | Public (in subdomain only) | Follows the subdomain example in the brief; low sensitivity; not repeated elsewhere on the site |
| Completed subjects | Public | Required content |
| Grades, GPA, transcript, working curriculum | **Omitted** | Forbidden by the brief; the documents were used only to list subject names and are not stored in the repository |
| Certificates (scans) | **Omitted** | Documents must not be published; only the level is mentioned |
| Internship and hackathon | Public | Professional achievement |
| Olympiad / contest results | Public (participation only) | Only true statements; no invented places or awards |
| Hobbies, club membership | Public | Required content |
| E-mail (personal Gmail) | Public, protected | Revealed only on click, not in HTML source |
| GitHub, LinkedIn | Public | Professional links |
| Phone number | **Omitted** | Forbidden by the brief (present in CV, deliberately removed) |
| Home address | **Omitted** | Forbidden by the brief |
| Date of birth, age | **Omitted** | Not needed |
| Photo of the owner | **Omitted** | Owner's choice |
| CV file | **Omitted** | Contains a phone number |
| Contact form submissions | Private | Stored in MySQL on the hosting account, never shown on the site |

## 3. Privacy and ethical risk assessment

| Risk | Description | Mitigation |
|---|---|---|
| Oversharing | A personal site invites more detail than needed (phone, address, photos, exact dates). | Every item classified in §2; phone, address, grades, documents and photos omitted; personal e-mail hidden behind a click; no analytics. |
| Copyright | Using logos, photos, icons or fonts without permission. | No university/company logos; no photos; own icons and fonts only under a permissive license (OFL) and listed in the README; all texts written for the site. |
| False claims | AI-generated text may invent awards, places, numbers or skills. | Each factual statement checked against the owner's answers and CV; participation is described as participation; projects "in progress" marked as such; team projects marked as team work. |
| Bias in generated text | AI text can be inflated ("passionate", "expert"), culturally one-sided or uneven between languages. | Neutral, factual tone; same meaning in all four languages; translations reviewed by the owner; Kazakh text not left as raw machine output. |
| Account security | Loss of GitHub, hosting or e-mail accounts would allow defacement. | Unique strong passwords; 2FA on GitHub and Google account; database password stored only on the server in `config.php` (git-ignored); no passwords in the submission. |
| Contact form abuse | Spam or injection through the form. | Server-side validation, length limits, prepared SQL statements, honeypot field, per-IP rate limit, output never rendered back to the public. |

## 4. Contact method

The site offers three contact channels that do not expose unnecessary data:
1. A contact form (name, e-mail, message). Data is stored only to reply and is not shared.
2. LinkedIn and GitHub profile links.
3. An e-mail address revealed on click (assembled by JavaScript, not present in the HTML source).

No phone number or messenger account is published.

## 5. Translation note

Machine translation may be used as a starting point. Every translated string is reviewed by the owner (Russian: native; English: C1; French: B1). Kazakh is the owner's weakest language; this is recorded as a known limitation if no native-speaker review is obtained.
