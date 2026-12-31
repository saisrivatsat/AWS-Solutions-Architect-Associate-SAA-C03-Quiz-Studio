# AWS Solutions Architect Associate | Quiz Studio

A free, no-login, independent learning website maintained by Sai Srivatsa Thangallapelly.

## Study and practice

- Twelve topic-wise technical modules covering architecture concepts and linked AWS documentation.
- Candidate-name entry only when starting a test.
- Randomized 65-question examinations drawn from 400 independently authored educational questions.
- Extended 140-minute countdown, multi-answer questions, flags, final review and submission.
- Separate score summary, domain breakdown, and detailed answer review with explanations and filters.
- Browser-local progress and results; no account, server-side collection or tracking.

AWS's standard exam duration is 130 minutes; this simulator uses 140 minutes for extended practice. Practice percentages are not official AWS scaled scores.

## Deploy on Netlify

Import this GitHub repository in Netlify. Select the main branch. No build command is required; publish directory is "." (repository root). The included netlify.toml configures deployment and basic response headers. The site is static. Netlify deployment must be performed separately.

## Run locally

Clone the repository and start a local static server from its root. No build step or package installation is needed if Python 3 is available.

```bash
git clone https://github.com/saisrivatsat/AWS-Solutions-Architect-Associate-SAA-C03-Quiz-Studio.git
cd AWS-Solutions-Architect-Associate-SAA-C03-Quiz-Studio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in a JavaScript-enabled browser. Stop the server with Ctrl+C. If port 8000 is already in use, select another port and use the matching URL. Serving the files over HTTP is preferable to opening `index.html` directly because browser storage behavior for local files can vary.

### Manual smoke-test checklist

Before publishing a change to the static site:

- Open the home page, then follow Study topics and Learning path navigation; use Back and Forward to confirm hash navigation works.
- Start a practice attempt with a sample name, flag an item, select an answer, and confirm the review screen retains the state.
- Submit a practice attempt and inspect the score summary and answer explanations.
- Reload the site in the same browser and confirm the score history is available; a fresh private browsing session should not be assumed to share that history.
- Check the exam and review screens at a narrow mobile viewport.

This checklist is for manual testing; it is not a record of completed tests.

## Content and privacy

The public demo contains only original practice material. The bundled question bank is publicly inspectable in source code and browser tools. No uploaded PDF, third-party exam dump, or copied answer collection is included. A protected authorized question bank requires a server-side data store and access controls; a public no-login static site cannot guarantee secrecy.

Study content is adapted from the maintainer's [SAA-C03 roadmap](https://github.com/saisrivatsat/AWS-Certified-Solutions-Architect-Associate-SAA-C03-Roadmap). See the [official AWS exam guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html) and [AWS certification preparation](https://aws.amazon.com/certification/certification-prep/) for current coverage and official learning resources. Independent educational project, not affiliated with AWS or Pearson VUE.

## Expanded bank

400 items: Security: 122, Resilience: 102, Performance: 96, Cost: 80. The 300 added items are original concept checks in 75 four-option topic families, with a distinct requirement and explanation for each. The engine prioritizes unseen questions, avoids the immediately preceding exam where possible, and limits same-family overlap when enough alternatives exist. Browser-local history is not shared across users. Original study references: [AWS exam guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html) and [Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/). No uploaded exam dump was used. Structural and runtime tests do not constitute independent technical certification of every answer.

## Session exit and local score history

End session / Exit is available during the exam and pre-submission review. End and view score submits the current responses and stores an early-ended result. Exit without saving score discards only the active attempt. Completed, timed-out and early-submitted score summaries are retained in browser localStorage with no fixed attempt-count cap, subject to browser storage limits and site-data clearing. Older scores are shown in a scrollable table; full question review remains available for the latest saved exam only. History is not synchronized across devices. Compact responsive exam layout keeps navigation accessible and allows long content to scroll without truncation.

## Website navigation and learning path

The site now includes Home, Study topics, Learning path, Architecture, Labs, Revision, Practice exam, Score history and Resources tabs. Hash-based routes work on static Netlify hosting and support browser Back/Forward and direct links. Exam question routes use zero-based URL indices; the interface displays one-based question numbers. The 28-day suggested study plan stores checklist completion in localStorage. The roadmap, architecture patterns, labs and service-selection reference are adapted from the maintainer's original roadmap repository. Expanded design-reasoning notes and daily exercises are independently authored suggestions, not completed labs. Active exam timers continue while browsing study pages; submitted exams cannot be reopened as active attempts via browser navigation.

## Schedule an exam

The Schedule an exam tab links to the official Pearson VUE AWS booking page and walks through sign-in, Exam Registration, selecting SAA-C03, delivery options, appointment and payment confirmation. The visual guides are non-interactive illustrative mockups, not official forms; the site never collects credentials or payment. Screens and availability can change. Official references: https://www.pearsonvue.com/us/en/aws.html and https://aws.amazon.com/certification/certification-prep/testing/.
