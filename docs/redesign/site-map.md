# Website redesign — site map

Working document for the Imagine Cities website redesign. Part one records the site as it
is today. Part two proposes a new structure. Decisions that need input are marked
**[D#]**.

Live site crawled 2026-11-08 at `https://www.imaginecities.com/`. It is a single-page app,
so pages were rendered in a browser, not fetched as HTML.

---

## Part one: the site today

### Pages

| Route | Page | What's on it | Links out to |
|---|---|---|---|
| `/` | Home | Hero ("Great cities are the result of fostering thriving neighbourhoods"), "How we help", three tool cards, eight partner logos, "Become a partner" | `/ourtools`, the three tools, partner websites, a Medium article |
| `/about` | About Us | Purpose, vision, mission, a quote, a carousel of Medium articles, volunteers, board (3 people) | Medium (4 articles), Prezi org chart, Volunteer Connector, LinkedIn |
| `/ourtools` | Our Digital Tools | "How to use our tools" intro, the three tools again | Medium, the three tools |
| `/searchengine` | Search Engine | Keyword search, 24 category filters, year filters (2008–2026), "My Favourites", recent articles | Medium (research categories), article sources |
| `/learning-guides` | Learning Guides | Adaptive Leadership Certificate block, "Skills Toolbox" of 11 guides (7 external, 4 on-site) | Google Form (enrol), 7 external sites, 4 guide pages |
| `/learning-guides/learningguide/:id` | Learning guide reader | Numbered chapters (e.g. Design Thinking: reference guide, what it is, case studies, exercises, resources), "Exit Guide" | Back to `/learning-guides` |
| `/lab` → `/lab/search/neighbourhood` | Creative Neighbourhood Lab | Directory with four tabs (Neighbourhood, Post-Secondary, Project, Research Project) and filters | Medium (user guide), detail pages |
| `/lab/neighbourhood/:id` | Neighbourhood profile | Programs, priorities, projects, description | `/lab/projects/:id` |
| `/lab/projects/:id` | Project | Project detail (4 projects listed) | Neighbourhood profile |
| `/lab/search/postsecondary`, `/lab/search/researchproject` | Directory tabs | Same pattern as above | Detail pages |
| `/contactus` | Contact Us | Three emails (general, fundraising, people & culture), feedback survey, Year in Review event, newsletter | Two Google Forms |

### Navigation

- **Header:** Home · About Us · Our Digital Tools (Search Engine, Learning Guides, Creative
  Neighbourhood Lab) · Contact Us. The nav label misspells "Neigbourhood".
- **Footer:** Home · About Us · Our Digital Tools · Contact Us · Terms of Use · Privacy ·
  cookie preferences.

### Problems that affect the redesign

1. **Neither assessment appears anywhere on the site.** The Neighbourhood Adaptability
   Assessment runs separately (`apps/assessment`, earlier on `fun-tested-13948191.figma.site`)
   with no link from the website.
2. **"Become a partner" goes to the Lab user guide on Medium**, not to anything about
   partnering.
3. **Terms of Use links to `#`.** Privacy is a Medium post.
4. **Much of the content lives off-site:** Medium for the "why" and the user guides, Google
   Forms for enrolment, feedback and events, Prezi for the org chart, Volunteer Connector for
   volunteering, 7 of 11 learning guides on other sites.
5. **The course has no page.** The Adaptive Leadership Certificate is a block on the
   learning guides page that goes to a Google Form.
6. **The home page is a list of tools, not a story.** It explains what the tools are, not
   who they're for or why the organization exists.
7. **"Our Digital Tools" duplicates the home page.**
8. **The copy is the 2024 version.** It uses "residents" and the v2.0.1 tagline;
   `source/strategy-2026-11.md` says "leaders" and has a new hero line.

---

## Part two: proposed structure

### The idea

Organize the site around **one journey** instead of a list of tools:

```
Assess  →  Learn  →  Measure again
(where     (guides for your stage,   (re-take the
 are we?)   the course, research)     assessment)
```

The assessments are the front door: Home has **one "Take an assessment" call to action**
above the fold, the same button is in every header, and every generic call to action goes
to `/assessments`, where everyone starts. The assessment result gives a stage, and that
stage filters the learning guides on Education.

### Proposed pages

| Proposed route | Page | Replaces | Notes |
|---|---|---|---|
| `/` | Home | `/` | One "Take an assessment" call to action above the fold |
| `/assessments` | Assessments | (new) | Where everyone starts; the two assessments as a sequence, stacked in order: What’s Important to You, then Neighbourhood (one card at launch) |
| `/assessments/neighbourhood` | Neighbourhood Adaptability Assessment | (new) | Same layout as the current assessment intro; "Start" opens the existing flow **[D5]** |
| `/assessments/[tbd]` | What’s Important to You (first assessment) | (new) | In development; length and where it runs to be confirmed **[D1]** |
| `/education` | Education | `/learning-guides`, `/ourtools` | Course feature + guides filtered by stage |
| `/education/adaptive-leadership-certificate` | Course page | Block + Google Form | |
| `/education/guides/:slug` | Learning guide | `/learning-guides/learningguide/:id` | Chapter reader, with stage tags |
| `/research` | Research search | `/searchengine` | Kept |
| `/for-organizations` | For Organizations | (new) | Insights reports for two kinds of organization; invite residents; talk to us **[D21]** |
| `/about` | About Us | `/about` | Our story, quotes, how labs help, volunteering |
| `/contact` | Contact Us | `/contactus` | Details, social links, feedback |
| `/privacy`, `/terms` | Legal | Medium post, `#` | Spec only; Terms page doesn't exist yet |

Not built now: Neighbourhood Lab (returns later), login and accounts (future), Year in Review.

Old URLs should redirect: `/searchengine` → `/research`, `/learning-guides` → `/education`,
`/ourtools` → `/education`, `/contactus` → `/contact`. The `/lab/*` redirect target is open
while the Lab is down **[D2]**.

### Navigation

- **Header:** Logo · Education · Research · About Us · **[Take an Assessment]** button
  (always visible, including on mobile). Assessments is reached through the button, not a
  nav link. The leadership certificate is a sub-page of Education.
- **Footer:** Assessments; Education & Research; About Us (our story, For Organizations,
  Contact Us); social links, Privacy and Terms; newsletter (the only sign-up on the site).

### Where each piece fits

| Piece | Lives at | Reached from |
|---|---|---|
| **Neighbourhood Adaptability Assessment** | `/assessments/neighbourhood` → the tool | `/assessments` (where the header button, Home hero, Education's "don't know your stage?" and every closing band land), the first assessment's result, footer |
| **What’s Important to You (first assessment)** | `/assessments/[tbd]` | `/assessments` (on top, once D1 is defined), footer, the Neighbourhood assessment's result (if not yet taken) |
| **Research search engine** | `/research` | Header, Home "How we help" |
| **Education content (learning guides)** | `/education`, `/education/guides/:slug` | Header, assessment result (filtered to your stage), Home |
| **Course (Adaptive Leadership Certificate)** | `/education/adaptive-leadership-certificate` | Education, footer |
| **For Organizations** | `/for-organizations` | Footer (under About Us), About Us, the Home logos section |
| **Neighbourhood Lab** | Not on the site for now | Explained on About ("How neighbourhood innovation labs help"); returns later |

### Connections

```mermaid
flowchart LR
  Home --> Assess[Assessments]
  Home --> Edu[Education]
  Home --> Research
  About --> Orgs[For Organizations]
  Home --> About[About Us]
  Assess --> A2[What’s Important to You (first assessment)]
  Assess --> A1[Neighbourhood assessment]
  A2 --> R2[Result: format TBD]
  R2 -.suggests.-> A1
  A1 --> Result[Result: your stage]
  Result -.if not taken.-> A2
  Result --> Guides[Guides for your stage]
  Edu --> Guides
  Edu --> Course[Adaptive Leadership Certificate]
  Guides --> Assess
  Orgs --> Invite[Invite residents]
  Invite --> A1
  Orgs -.later.-> Insights[Insights]
  Footer --> Contact
```
