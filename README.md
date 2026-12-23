# Language and Computation Lab: website

Source of the lab website, served at <https://langcomp.sc.fsu.edu/> from the GitHub organisation
[`fsu-langcomp`](https://github.com/fsu-langcomp). The lab is in the Department of Scientific Computing at
Florida State University and is led by Thomas Stephan (Tommie) Juzek.

**Status: live and indexable, updated 23 December 2026.** Online since 20 December 2026 (Tommie's go-ahead, to share
with students), from the public repository `fsu-langcomp/fsu-langcomp.github.io`, and at the department's
address, <https://langcomp.sc.fsu.edu/>, since 23 December 2026 (step 5); `fsu-langcomp.github.io` redirects
there. The prototype note was removed and the page made indexable (`index, follow`) on 23 December 2026
(Tommie, step 3). On People, each group is in alphabetical order by surname (Tommie, the same day).
**Each push publishes**, so push only on Tommie's go-ahead, and only text he has reviewed: the footer's AI
statement depends on it.

## What is here

| File | What it is |
|---|---|
| `index.html` | The whole site: one page with the sections About, Research (the papers grouped under the two focuses), People, Around the lab, Study with us, Contact |
| `assets/style.css` | The style: Newsreader and Inter, hairlines, one gold accent, light mode only |
| `assets/waves.js` | The wave lines behind the masthead (decorative; still under reduced motion) |
| `assets/fit.js` | Fits the title to the width of the column (the page works without it) |
| `assets/share-card.jpg` | The picture shown when the link is shared (Open Graph): the masthead and the address at 1200 × 630, rendered from the page (step 6) |
| `assets/fonts/` | The two typefaces, self-hosted, with their licence texts |
| `assets/people/` | Photographs for People, one per person (`first-last.jpg`): Tommie's and Alyssa's now (Alyssa's since 21 December 2026), Bryce's and Riley's when they come, their tiles showing initials until then (step 10). Not under the site's licences; each committed once its person has approved it |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The icon: the SVG for desktop browsers; the ICO (16, 32, 48 px) and the 180 px PNG for phones and others that do not use SVG icons (23 December 2026) |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `CNAME` | The custom domain, `langcomp.sc.fsu.edu`, for GitHub Pages (step 5). Removing it takes the site back to `fsu-langcomp.github.io` and leaves the department's address pointing at nothing |
| `LICENSE`, `LICENSE-DATA` | MIT No Attribution (code) and CC0 1.0 (text), confirmed by Tommie on 23 December 2026 (step 7) |
| `robots.txt`, `sitemap.xml` | For search engines, pointing at `langcomp.sc.fsu.edu` |

There is no build step. Edit the HTML and reload.

## Preview

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8777 --bind 127.0.0.1

and open <http://127.0.0.1:8777/>. Stop the server with Ctrl-C.

## Design

Modest, in the style of the pages for the talk *What Is Left to Write?* (1 October 2026), in light mode
(Tommie, 24 November 2026). The talk's warm white is the ground here and its black is the text; the gold is
darkened where it carries text so that it passes WCAG AA on the paper ground. Text colours were checked for
contrast: ink 16.9, secondary 9.6, tertiary 5.2, gold 5.4 to 1.

The layout is one column that fills the window at every width (Tommie, 24 November 2026: use the horizontal
space, one column, the title across the full width, no cards under the masthead). There are no layout
breakpoints to maintain: the gutter is 5% of the window (20 to 96 px), and the page stops growing at 1920 px.
Sizes are in rem, and the root size rises from 16 px at a 1000 px window to 20 px at 1920 px, so a wide window
gets larger type as well as longer lines. The title is fitted to the column: two lines on phones, one line from
640 px. The stylesheet sizes it from the measured width of the text, and `assets/fit.js` makes the fit exact.
Known cost: at full width a line of body text runs to about 165 characters; if that reads badly, give
`.prose p` a `max-width` in `ch`. A multi-column version (label rail, split masthead, two or three columns) was
tried the same day and dropped. Checked at 390, 700, 1024, 1280, 1536, and 1920 px.

Changes of 19 December 2026 (Tommie's review of the preview): the menu is larger at every width (two rows on
phones, one row from 560 px); the gold dash above the kicker is gone; the waves sit behind the masthead only,
not behind the menu, and are a little stronger, with a soft paper-coloured halo keeping the kicker and the
subtitle legible where lines cross them; the kicker reads Florida State University first (for visitors who do
not know the department), a notch larger and in gold; the tagline became "Computational linguistics at Florida
State University" and the "led by" byline was dropped, as Tommie now appears as PI under People; section
headings are larger (then larger again the same day: 1rem on phones, 1.1875rem from 900 px, in the darker grey); People is two groups of tiles, Members and "Former members, collaborators, and
friends" (since 23 December 2026 "Collaborators and friends", Tommie: Bryce and Riley agreed to be collaborators
or friends of the lab, not members or former members), and every tile names the person's role. Checked at 390, 768, 1024, 1366, 1440, and 1920 px.

Photographs, later the same day (Tommie: most lab sites show them, and everyone is keen): one per person. This
replaces the earlier plan of no photographs at launch. The model is the GUCL people page
(<https://gucl.georgetown.edu/>), chosen by Tommie over the PULSE Lab's team page
(<https://pulse.sc.fsu.edu/team/>): a round photograph beside the text, then the name, the role with the
years, and a line on the work, with no boxes. The circle is 5.5rem, 6.5rem from 900 px. There is one person per
row on phones and tablets, two on laptops and three on wide desktops. On phones the years go on their own line.
An entry without an image still works (the UW NLP people page, names only, is the reference for that). Until
their photographs come, the other entries show the person's initials in a single-colour circle: Tommie asked for
them in place of the placeholder avatars (20 December 2026), so that the page can go live before the
photographs. His own tile keeps his portrait (his decision, the same day), and Alyssa's tile has had a photograph
since 21 December 2026. See step 10. The links under a name go to the person's own public pages, as Tommie passed
them on (21 December 2026): Alyssa's LinkedIn and GitHub, Bryce's profile on FSU's AI site
(<https://ai.fsu.edu/research/bryce-anderson>), and Riley's Google Scholar profile. In anything written about the
people on People, use names, not pronouns; where a pronoun cannot be avoided, "they" (Tommie, 21 December 2026).

The waves, later the same day (Tommie: the gold and the blue should move at different paces): each bundle
drifts one window width per cycle at its own pace, so the bundles slide past one another. The gold takes 90 s
(it was 180 s); the violet still takes 240 s, drifting the other way; the blue takes 300 s (it was 240 s, almost
in step with the gold). On a 1440 px window that is 16, 6 and 5 px a second. Under reduced motion all three
stay still.

Changes of 20 December 2026 (Tommie's content pass): About is in Tommie's own words (see Scope). The research
cards and Selected work are now one Research section, because the cards repeated About and the paper lines.
Each focus has one heading that joins Tommie's words from About to its title ("Model mechanisms: Where model
language behaviour comes from"; "The ‘what’ and its impact: AI-associated language change"), then its papers.
At Tommie's request the same day, the notes that closed the two focuses (the open question; the caution on
causality) moved to About, made more general; AI Word Explorer was dropped as out of date; and the pointer to
Tommie's research page and Google Scholar was left out for now, since in a lab it set him above the others. The two focuses sit
side by side from 900 px, their headings sharing a row so that the two lists start level, and one after the
other below that. People follows Research, so the papers follow the directions they back. Checked at 390,
900, and 1440 px. Later the same day, at Tommie's suggestion, Around the lab moved up to follow People, so
that Study with us leads straight into Contact and the page ends on how to join and how to write (checked at
390 and 1440 px). Contact now gives only the address ("Write to Tommie at tjuzek@fsu.edu"), at his request:
the PhD route is the line just above it, and after a jump to Contact from the menu that line stays in view on
laptops and most phones (measured; on the smallest phones it sits just above the screen). On People, initials
in a single-colour circle replace the placeholder avatars (step 10). The footer is now
two lines, its items separated by middle dots (his request, the same day): the lab, the department, the
university, and the date, then the credits. A no-break space before each dot keeps a wrapped line from starting
with one; at 1440 px the footer is three lines instead of four paragraphs.

## Scope

A broad church (Tommie, 19 December 2026): the lab is a home for any student who wants to work on
computational linguistics with Tommie, on the lab's directions or on a question of their own. The boundary is
the one on his PhD page: language is the object of study. The first two paragraphs of About are in Tommie's own words (20
December 2026), with only language errors fixed, so keep them close to his words; the third holds the notes on
causality and on open questions, moved there from Research at his request. It opens with the openness: the lab is a place at
Florida State University (FSU), in Tallahassee, north Florida (the location added on 22 December 2026), for anyone
interested in computational linguistics, and the approaches are computational in a broad sense. The
two current focuses follow at once, so that reviewers, journalists, and search engines still see straight away
what the lab works on, and Research lists the work under each. The openness is also said at the top of Study with us
and in the descriptions for search and sharing (meta, Open Graph, JSON-LD). Study with us also has one sentence
on FSU's rankings (22 December 2026): it links to FSU's own rankings page and gives no exact number, so that it
needs no yearly update (when checked that day: Niche No. 12, TIME No. 17, and U.S. News No. 24 among public
universities). Say "a place" or "with
Tommie", never that the lab is the place or the home of computational linguistics at FSU: Modern Languages and
Linguistics runs the master's track. Work outside the two directions enters Research or People once it exists;
a student's topic is named only with their agreement.

## Relation to tjuzek.com

Agreed 19 December 2026 (Tommie): the PhD page, <https://tjuzek.com/phd/>, stays on tjuzek.com and holds every
fact about doing a PhD with Tommie: whether there is an opening, the funding deadline, fit, funding,
eligibility, and how to write. An applicant applies to the programme and finds an advisor, so the page speaks in
his voice, and it moves with him, which this hostname would not. This site shows the group a student would join
and every way in. It gives the PhD one line, without a date, with links to the department's page for the degree
(<https://www.sc.fsu.edu/graduate/phd>, added at Tommie's request on 20 December 2026) and to the PhD page, which
also holds the application links; so the September refresh of the PhD page is the only one needed. Contact, which
follows that line, gives only the address (Tommie, 20 December 2026). Facts that change live in one
place; the rest agrees across the two sites (the programme's name; "language is the object of study"). Settled
20 December 2026 (Tommie): both sites name the degree as the department does, the PhD in Computational Science
(they said "PhD in Scientific Computing", the department's name). If the
site goes live before 15 January 2027, for instance at `fsu-langcomp.github.io`, the deadline may stand on the
PhD line until then. The lab's structured data carries `"@id": "https://langcomp.sc.fsu.edu/#lab"` for
tjuzek.com to point to; the cross-links are step 8 below.

## Wording rules

Tommie's tile under People reads "Tommie Juzek" (his choice, 20 December 2026), without the courtesy
appointment in Modern Languages and Linguistics; the structured data keeps "Thomas Stephan Juzek", with "Tommie
Juzek" as the alternate name, so the tile still connects to his record on tjuzek.com.

The rules of tjuzek.com apply: British English, no em dashes, the Oxford comma. On AI and human language the
register is hedged: an association has been measured, causality has not been established. For model behaviour,
use "model language behaviour" and "misalignment"; preference training "tilts". Do not add sections addressed
to an audience by name.

## Before launch

1. Tommie reviews the wording, above all the tagline, the About paragraphs and the two research directions.
2. Everything tagged `pending` in `index.html` is settled. People: settled on 19 December 2026; keep each person
   under the heading they agreed to (Tommie's planning notes hold the details). The FLAIRS-38 paper
   is listed (Tommie, 20 December 2026); its one-line description was checked against the arXiv abstract.
3. Done 23 December 2026 (Tommie): the `.proto` note removed and `robots` set to `index, follow`; no `.pending`
   tags are left.
4. Done 23 December 2026 (Tommie): the title drops "and NLP" and reads "Language and Computation Lab |
   Computational Linguistics at Florida State University". The page stays in British English.
5. Done 23 December 2026. Scientific Computing's DNS (Michael, SC IT) has a CNAME from `langcomp.sc.fsu.edu` to
   `fsu-langcomp.github.io.` and the TXT record `_github-pages-challenge-fsu-langcomp.langcomp.sc.fsu.edu` that
   verifies the domain for the `fsu-langcomp` organisation (verified by Tommie the same day; leave the record in
   place). The `CNAME` file here sets the custom domain; GitHub's certificate (Let's Encrypt) came within minutes,
   and Enforce HTTPS is on. Both GitHub addresses, with any path, redirect to `https://langcomp.sc.fsu.edu/`.
   To check: `dig +short CNAME langcomp.sc.fsu.edu` gives `fsu-langcomp.github.io.`; the Pages settings are at
   `gh api repos/fsu-langcomp/fsu-langcomp.github.io/pages`. Moving to the custom domain was not the launch;
   that followed later the same day (step 3).
6. `robots.txt` and `sitemap.xml` are in place (19 December 2026). A modest search pass followed on 23 December
   2026 (Tommie asked for one that does not overdo it): the meta description is the About lead, cut to 140
   characters to fit a search result; Open Graph gained the site name, the locale, and the share card
   (`assets/share-card.jpg`, the masthead with the address, rendered with headless Chrome under reduced motion;
   render it again if the title or the kicker changes); the JSON-LD gained the lab's town. Google Search Console:
   added the same day under Tommie's Google account, as a URL-prefix property verified by the HTML tag in the
   page's head (keep the tag). The organisation's profile followed the same day
   (Tommie): its name, description, website, and location are set, and a minimal welcome page is in the public
   repository `fsu-langcomp/.github` (`profile/README.md`); this repository's website field points here.
7. Licence: `LICENSE` (MIT-0, code) and `LICENSE-DATA` (CC0, text) added on 19 December 2026, matching
   tjuzek.com; confirmed by Tommie on 23 December 2026.
8. Done 23 December 2026, kept minimal at Tommie's request: tjuzek.com links to the lab in the home page's
   mentoring sentence ("mentoring undergraduate and graduate research in the Language and Computation Lab"),
   on the PhD page ("In my group (the Language and Computation Lab), language is the object of study"), and in
   `llms.txt` (the lab's address in the sentence that names the lab); the home page's Person entry lists the
   lab under `affiliation`, with the `@id` above. The rest of the plan agreed on 19 December 2026 is not needed:
   linked once is enough (Tommie, the same day). Not done: the link beside FSU Profile, GitHub, and AI Word
   Explorer; the "Already at FSU?" note and `teaching.html#students` pointing to the lab's Study with us; the
   PhD page's `mentions`; the CV and the department's pages; and the PhD page's first sentence. The plan as
   agreed:
   - `phd/index.html`: one linked line, "PhD students join my group, the Language and Computation Lab", for
     instance after "In my group, language is the object of study"; the note "Already at FSU?" points to
     `https://langcomp.sc.fsu.edu/#study` (it now points to `teaching.html#students`); the page's structured
     data names the lab under `mentions` (the `@id` above, with the name and the address).
   - `teaching.html#students`: keep the mentoring statement and point to `https://langcomp.sc.fsu.edu/#study`
     for the ways in.
   - `index.html`: a link to the lab beside FSU Profile, GitHub, and AI Word Explorer, and the lab named in the
     first paragraph; the Person entry lists the lab under `affiliation` (the `@id`, with the name and the
     address).
   - `llms.txt`: the lab's address in the sentence that already names the lab.
   - The CV (`general-resources/juzek-cv.tex`) and the department's pages list the lab.
   - Optional, Tommie's call (raised 19 December 2026): the PhD page's first sentence speaks only of the current
     line ("If you want to find out where model language behaviour comes from"); half a sentence could carry
     the broad church, which its "In short" box and its section on fit already state.
9. When the podcast launches, add it under "Around the lab" (a comment marks the place).
10. Photographs: not needed for launch. Until they come, the other tiles show the person's initials in a
    single-colour circle, a light tint of the gold (`.initials`; Tommie, 20 December 2026); Tommie's tile keeps
    his portrait (his decision, the same day). When they come, one
    per person, each sent or approved by that person for this site: crop square, at least 320 px (640 px is
    better), save as `assets/people/<first-last>.jpg`, and swap the initials for the image (the comment in
    People says how). Tommie adds each photograph as it comes, so photographs and initials stand side by side
    in the meantime. Tommie's tile shows the
    home-page portrait, as a stand-in until he picks one; it is © McKenzie Harris, so the footer credit and the
    JSON-LD `ImageObject` on the founder travel with it. Her permission covers this site too (Tommie, 20
    December 2026), so the portrait is committed: it is tjuzek.com's 320 px `thomas-juzek-avatar.jpg`, with no
    metadata. `assets/people/` is no longer kept out of git; commit each new photograph only once its person has
    approved it. Tommie will use the site to ask the others for their photographs; he
    wrote to Bryce and Riley by 23 December 2026. Alyssa's came first
    (21 December 2026, through Tommie, with the LinkedIn and GitHub links for the tile): cropped square from the
    1365 × 2048 original to match the framing of Tommie's (the head near the top, the eyes about a third of the way
    down), scaled to 320 px, and saved from its pixels alone. Do the same with each photograph, so that no
    metadata goes live: this original carried the camera's serial number and the time of the shoot.
    **The Mii-style placeholders never go live.** The preview showed avatars cropped from a sheet Tommie
    supplied (19 December 2026), which imitate Nintendo's Mii characters. They left the page on 20 December
    2026, and their crops left `assets/people/`, so they cannot be committed with the photographs.
11. Motion: the waves move on their own, for longer than five seconds, beside the content. WCAG 2.2.2
    (Pause, Stop, Hide, level A) asks for a way to pause such motion, and is usually read as covering
    decorative motion too. The page already stills the waves for visitors whose system asks for reduced
    motion; whether that alone is enough is debated. The safe fix is a small pause button in the masthead.
    Decided 23 December 2026 (Tommie): no pause button, since the motion is slow; the page still stills the
    waves under reduced motion.

## Licence

As on tjuzek.com (confirmed by Tommie on 23 December 2026; step 7): the code under MIT No Attribution (`LICENSE`), the text under CC0 1.0
(`LICENSE-DATA`). The typefaces are not covered by either: they are under the SIL Open Font License, and their
licence texts are in `assets/fonts/`. Nor are the photographs in `assets/people/`: they are shown with the
permission of the people pictured, and their rights stay with them and with the photographers (the footer says
so). Tommie's portrait is © McKenzie Harris, used with permission.

## AI assistance

Claude (Anthropic), working in Claude Code, built this site under Tommie Juzek's direction. The text is either
Tommie's own words, polished by Claude, or Claude's suggestions that he carefully weighed and accepted (the
footer says so, in his terms of 20 December 2026). The first drafts were Claude's, from his published pages.
Nothing goes live that Tommie has not reviewed, so that the footer stays true.

## Contact

Thomas Stephan (Tommie) Juzek, Department of Scientific Computing, Florida State University.
