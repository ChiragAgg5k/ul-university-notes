# Essay plan: agreed with Dhruv

Finalised by Chirag and Dhruv (shared page "Real-Time or Post-Match? Essay Plan", 26–27 Nov 2026). This replaces the 26 Nov proposal (rules-to-features pilot), which is in git history. Not essay text: write every section yourself and log AI prompts for the declaration.

## Topic and gap

- **Title:** Real-Time or Post-Match? A Critical Review of Requirements Engineering for AI-Driven Esports Coaching Tools.
- **Idea:** coaching tools are built around what AI and analytics can do; the essay asks what players actually need, through a requirements-engineering lens.
- **Dissertation link:** groundwork for Dhruv's dissertation (gameplay video analysis for real-time performance feedback).
- **Gap:** esports work studies player views of live feedback tools through small surveys and design studies (Rijnders et al. 2022; Wang et al. 2025). Nobody has applied SE requirements-mining methods (Maalej & Nabil 2015; Dąbrowski et al. 2022) to the public feedback on these tools, or separated in-game from post-match requirements.
- **Main RQ:** What requirements do players express for real-time AI feedback in esports coaching tools, and how do they differ from those for post-match analysis?
- **Sub-RQ:** Which requirement categories are most often linked to complaints?
- **Open:** read Wang et al. (2025) in full. If it already separates in-game and post-game requirements, make mining at scale (vs a recruited survey) the main point of the gap.
- **Genre:** one genre, e.g. League of Legends or Valorant.

## Literature: three themes

| Theme | Starting review | Likely flaw to point out |
| --- | --- | --- |
| A. Esports analytics and AI coaching tools | Reitman et al. 2020 | professional data, prediction accuracy, not whether feedback helps players |
| B. Requirements engineering for AI | Ahmad et al. 2023 | interviews builders (developers, data scientists), not end users |
| C. Mining user feedback for requirements | Dąbrowski et al. 2022 | mobile app stores, not gaming tools; game reviews differ (Lin et al. 2019) |
| All | | none covers real-time feedback during an activity, where timing and distraction matter |

## References (12, all peer-reviewed; read each in full)

| # | Paper | Theme | Checked |
| --- | --- | --- | --- |
| 1 | Reitman et al. 2020, *Games and Culture* 15(1) 32–50, doi:10.1177/1555412019840892 | A | Crossref, 26 Nov |
| 2 | Hodge et al. 2021, *IEEE Transactions on Games* 13(4) 368–379, doi:10.1109/TG.2019.2948469 | A | Crossref, 26 Nov |
| 3 | Rijnders, Wallner & Bernhaupt 2022, PACM HCI 6(CHI PLAY), doi:10.1145/3549506 | A | Crossref, 26 Nov |
| 4 | Wang, Dormann & Wallner 2025, "Player Perception Matters: Insights into the Use of Esports Live Companion Tools", FDG 2025, pp. 1–14, doi:10.1145/3723498.3723801 | A | Crossref, 28 Nov |
| 5 | Lee et al. 2025, "Crafting Champions", CHI '25, doi:10.1145/3706598.3713141 | A | Crossref, 26 Nov |
| 6 | Ahmad et al. 2023, *Information and Software Technology* 158, 107176, doi:10.1016/j.infsof.2023.107176 | B | Crossref, 26 Nov |
| 7 | Vogelsang & Borg 2019, RE 2019 Workshops (REW), pp. 245–251, doi:10.1109/REW.2019.00050 | B | Crossref, 28 Nov |
| 8 | Amershi et al. 2019, CHI '19, doi:10.1145/3290605.3300233 | B | Crossref, 26 Nov |
| 9 | Dąbrowski et al. 2022, *Empirical Software Engineering* 27(2), 43, doi:10.1007/s10664-021-10065-7 | C | Crossref, 26 Nov |
| 10 | Maalej & Nabil 2015, "Bug report, feature request, or simply praise?", RE 2015, pp. 116–125, doi:10.1109/RE.2015.7320414 | C | Crossref, 28 Nov |
| 11 | Lin, Bezemer, Zou & Hassan 2019, *Empirical Software Engineering* 24(1), pp. 170–207, doi:10.1007/s10664-018-9627-4 | C | Crossref, 26 Nov (settles "check year and pages") |
| 12 | Mallya, Ferrari, Zadenoori & Dąbrowski 2026, 'From Online User Feedback to Requirements: Evaluating Large Language Models for Classification and Specification Tasks', REFSQ 2026, LNCS, pp. 161–177, doi:10.1007/978-3-032-21423-2_11 (arXiv:2510.23055) | C | Crossref, 28 Nov; LNCS volume still to add |

Bibliography only: Białecki et al. 2024, Pluss et al. 2019, Wang et al. 2024, Joo et al. 2023, Habiba et al. 2024, Pagano & Maalej 2013. The rules (≥10, ≥8 peer-reviewed, ≤3 per researcher or institution) were checked on 27 Nov and are met.

## Research plan (≤5 paragraphs)

1. Design: mixed methods; mine feedback, then validate with interviews.
2. Data: reviews and forum posts for 5–6 tools across 2–3 games, in a fixed date range.
3. Analysis: Maalej & Nabil categories first, then esports codes; scale up with LLM classification checked against manual coding (Mallya et al. 2026).
4. Validation: interviews with 8–10 players and coaches to confirm and rank requirements (needs ethics approval).
5. Limitations: reviews over-represent unhappy users; results are game-specific.

## Pilot (cut-off Mon 30 Nov)

- 3 tools in one genre; Reddit, Trustpilot and store pages; 30–40 items per tool (90–120 total), by hand, no scraping.
- Include only items mentioning a feature, problem or wish.
- Code: Maalej & Nabil categories (bug report, feature request, user experience, rating), then esports codes (feedback timing, accuracy and trust, distraction and overlay, performance, personalisation, privacy and fair play, cost), plus a tag: in-game, post-match or both.
- Both code the same 30–40 items for Cohen's kappa; an LLM classifies the same anonymised items for comparison.
- Ethics practice: public posts only, no contact, no usernames or URLs (IDs R001…), paraphrase rather than quote, private storage, delete after marks.
- If not done by 30 Nov, drop the pilot and submit the 3,000-word version.

## Split and words (3,000 version / 2,500 version)

| Section | Writer | 3,000 | 2,500 |
| --- | --- | --- | --- |
| Introduction | Dhruv | 300 | 250 |
| Theme A | Dhruv | 550 | 400 |
| **Theme B: RE for AI** | **Chirag** | 400 | 300 |
| **Theme C: mining user feedback** | **Chirag** | 450 | 350 |
| Discussion, gap and RQs | Both | 400 | 300 |
| **Research plan** | **Chirag** | 450 | 400 |
| Pilot | Dhruv | 300 | 350 |
| Conclusion | Both | 150 | 150 |

Both collect and code the pilot data.

## Points to raise with Dhruv

- **AI declaration is missing from the plan.** The brief gives 10 of the 70 marks to "appropriate, transparent use of AI"; the plan's marks table stops at 60 and has no words for it. Add a short AI-use section (about 150 words) and keep a prompt log from now, including the LLM used in the pilot and the AI-assisted source search.
- **Word count:** the plan says 3,000, or 2,500 with a pilot, to confirm with Jim. On 26 Nov Chirag assumed 3,500. Agree one number.

## Timeline

| Day | Task |
| --- | --- |
| Thu 26 Nov | agree the split; read Wang et al. 2025 |
| Fri 27 Nov | read the three reviews; notes table |
| **Sat 28 Nov** | collect pilot data (split the tools) |
| **Sun 29 Nov** | first coding round; start writing themes |
| **Mon 30 Nov** | shared 30–40 items, kappa, LLM comparison; pilot cut-off |
| Tue 1 Dec | gap, RQs, research plan |
| Wed 2 Dec | pilot, introduction, conclusion; combine |
| Thu 3 Dec | references, word count, file name, proofread |
| Fri 4 Dec, 10:00 | submit |
