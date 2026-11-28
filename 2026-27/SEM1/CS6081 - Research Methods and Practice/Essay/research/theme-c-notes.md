# Theme C reading notes: mining user feedback for requirements

Reading notes for the Theme C section (~450 words) of "Real-Time or Post-Match?". These are notes, not essay prose. Every number below was read in the full text named in the verification log, unless marked **[not read in full]**. Quotes are verbatim, under 25 words, and marked "Quote". Page numbers follow the conventions in the log. Where only a preprint was available, the preprint page is given and the published page is an estimate marked "≈".

## Verification log

| # | Paper | Full text read | Page convention used | DOI on Crossref (28 Nov 2026) |
| --- | --- | --- | --- | --- |
| 1 | Dąbrowski et al. 2022 | Yes, publisher open-access PDF (63 pp.) | Article pages "p. N of 63" | 10.1007/s10664-021-10065-7 resolves: EMSE 27(2), article 43, published 20 Jan 2022 |
| 2a | Maalej & Nabil 2015 | Yes, authors' accepted version ("IEEE copyrighted paper – Accepted for publication at IEEE RE 2015"), 10 pp., via Wayback snapshot of mast.informatik.uni-hamburg.de, Aug 2017 | Preprint p. 1–10; proceedings pp. 116–125 have the same page count, so preprint p. N ≈ p. 115+N | 10.1109/RE.2015.7320414 resolves: RE 2015, pp. 116–125 |
| 2b | Maalej, Kurtanović, Nabil & Stanik 2016 | **Partly.** Only pp. 311–321 (an annotated 7-page excerpt hosted by D. Berry, Waterloo). Pages 322–331 not read | Journal pages | 10.1007/s00766-016-0251-9 resolves: Requirements Engineering 21(3), 311–331 |
| 3 | Lin et al. 2019 | Yes, authors' preprint (38 pp.) via Wayback snapshot of asgaard.ece.ualberta.ca | Preprint p. N. Published pages 170–207 are also 38 pp., so preprint p. N ≈ p. 169+N (unverified) | 10.1007/s10664-018-9627-4 resolves: EMSE 24(1), 170–207; online 15 Jun 2018 |
| 4 | Mallya et al. 2026 | Yes, arXiv 2510.23055v1 (15 pp., 27 Oct 2025). **LNCS version not read** (paywalled) | arXiv p. N. LNCS is 17 pp. (161–177), so pages do not map | 10.1007/978-3-032-21423-2_11 resolves: LNCS, REFSQ 2026 proceedings, pp. 161–177, online 25 Mar 2026 |
| S1 | Pagano & Maalej 2013 | Yes, authors' version (8 pp., TUM site) | Section refs only (8 pp. vs 10 pp. in proceedings) | 10.1109/RE.2013.6636712 resolves: RE 2013, pp. 125–134 |
| S2 | Guzman & Maalej 2014 | Yes, authors' version (10 pp.) via Wayback snapshot of mast.informatik.uni-hamburg.de | Preprint p. N ≈ p. 152+N | 10.1109/RE.2014.6912257 resolves: RE 2014, pp. 153–162 |
| S3 | Groen et al. 2017 | Yes, authors' version (Dalpiaz's Utrecht page, © IEEE notice) | No page numbers in that copy; cite section headings | 10.1109/MS.2017.33 resolves: IEEE Software 34(2), 44–52 |
| L1 | Wei et al. 2023 (LLM) | Yes, arXiv 2311.03058v1 ("Accepted for ICTAI") | arXiv p. N | 10.1109/ICTAI59109.2023.00135 resolves: ICTAI 2023, pp. 898–904 |
| L2 | Hadi & Fard 2023 (pre-trained transformers) | **Partly.** Abstract and introduction of arXiv 2104.05861v3 (findings summary for RQ1 and RQ2; dataset descriptions) | arXiv p. N | 10.1007/s10664-023-10314-x resolves: EMSE 28(4), article 88, published 23 May 2023 |

Not verified: the LNCS volume number for REFSQ 2026 (Crossref gives the series, editors Guizzardi and Araújo, and pages, but no volume number).

---

## 1. Dąbrowski, Letier, Perini & Susi (2022): systematic literature review

**Aim.** Survey how app review analysis supports software engineering. Five RQs: types of analysis (RQ1), techniques (RQ2), SE activities supported (RQ3), how approaches are evaluated (RQ4), and how well they support engineers (RQ5) (p. 3).

**Data source and method.**
- Kitchenham-style SLR. Six digital libraries searched for January 2010 to December 2020 (p. 4).
- 1,656 hits (303 duplicates), 1,353 screened, 1,225 excluded. Then 14 more from issue-by-issue search and 40 from snowballing, giving **182 papers, published 2012–2020** (p. 5).
- Screening reliability: four authors double-classified a sample of 20 papers, Cohen's kappa = 0.9 (p. 5).
- Coding reliability by percentage agreement: intra-rater 90–100%, inter-rater 80–87% (Table 4, p. 9).
- The first author alone ran search and selection (footnote 3, p. 4) and coded data extraction, cross-checked on 10% and 20% samples (p. 49).

**Key findings.**
- Growth: 53% of the 182 studies were published in the last three years (p. 9). Venues: 65% conferences, 23% journals, 10% workshops, 2% book chapters (p. 9). RE (11 papers) and EMSE (10) are the top venues (Table 5, p. 11).
- Analysis types (Table 7, p. 12): classification 105 studies (58%, "by far the most common", p. 11), information extraction 56 (31%), content analysis 54 (30%), clustering 44 (24%), sentiment analysis 40 (22%), recommendation 30 (16%), summarization 25 (14%), search and information retrieval 24 (13%), visualization 20 (11%).
- Techniques (Table 9, p. 18): NLP 113 (62%), machine learning 108 (59%), statistical analysis 53 (29%), manual analysis 45 (25%). The most used ML algorithms (Table 12, p. 23) are Naive Bayes (43 studies, 24%), SVM (39, 21%), Decision Tree (31; the PDF prints "187%", which must be a typo for about 17%), Logistic Regression (23, 13%) and LDA (36, 20%). Neural networks appear in only 12 studies (7%). The review ends in 2020, so it covers no LLM work.
- SE activities (pp. 24–25): requirements 36%, maintenance 36%, testing 15%, design 4%. 14 activities in all. Requirements elicitation is the largest single activity (26%). **62 studies (34%) named no SE activity at all** (p. 25).
- Evaluation (RQ4, p. 34): 109 studies evaluated empirically, 105 for effectiveness and 23 for user-perceived quality. Annotators per dataset ranged from 1 to 5, median 2. **"Only 26 primary studies (25%) reported how the quality of their annotated datasets has been measured"** (p. 34). Cohen's kappa, percentage agreement and Jaccard were the usual measures.
- Most studies did not release datasets or tools: 23 public annotated datasets and 16 public tools were found (p. 34). The authors also contacted the authors of 105 studies to ask for replication packages (footnote 14, p. 34).
- Datasets (p. 35; Table 18, p. 37): **84% built from Google Play and Apple App Store reviews**. Median dataset 2,800 reviews (range 80 to 41,793) from one store, 19 apps and 6 categories.
- Results (RQ5, Table 21 and p. 41): state-of-the-art classification shows median precision above 81% and median recall around 83%. Feature extraction is weakest: median precision 58%, recall 62%, precision range 21–84%. Results were too diverse for meta-analysis (p. 39).
- User studies: 23 in total, with 1 to 85 participants, median 9 (p. 39).

**Limitations.**
- Stated by the authors: the evaluation datasets are small, averaging 2,800 reviews when popular apps get more than 5,000 reviews a day (§4.4, p. 46). Replication packages are rare, and only one replication study was found (§4.5, p. 47). It is unclear whether tools are good enough for practice (§4.6, p. 47). Practitioners' needs were never studied, so "current research is data-driven rather than goal-driven" (§4.7, p. 47). No study assessed efficiency or scalability (§4.9, p. 48). Supervised ML needs annotated data that may be domain- and time-specific, and is exposed to data drift (§4.10, p. 48). Own threats: incompleteness, publication bias, and single-coder subjectivity (§5, p. 49).
- Critical reader:
  - Scope is app stores by design. The text says other channels such as Twitter, Reddit and JIRA exist, but most research is on app reviews (p. 2).
  - The word "game" appears once, and only in a reference title (Khalid et al. 2014, on device prioritisation for Android game apps). "Steam" does not appear, and Lin et al. (2019) is not among the 182 papers. Checked by text search of the full PDF.
  - The language of the reviews studied is not analysed as a dimension. "Papers not written in English" was an exclusion criterion for the papers themselves (Table 1, p. 6).
  - There is an internal inconsistency: p. 25 says 34% of studies named no SE activity, while p. 46 says "Most studies (61%) relate their approaches to potential software engineering activities", which implies 39%. Do not quote either figure as exact without that caveat.

**Quotes.**
- Quote: "So far, research in this area has been driven mostly by the opportunity to apply ML techniques on app reviews." (p. 46)
- Quote: "Only 26 primary studies (25%) reported how the quality of their annotated datasets has been measured." (p. 34)

---

## 2. Maalej & Nabil (2015), with the Maalej et al. (2016) journal extension

### 2a. RE 2015 paper (read in full, authors' version)

**Aim.** Compare probabilistic techniques for classifying app reviews into four types: bug report, feature request, user experience and rating (Abstract, §III-A).

**Data.**
- Apple App Store: ~1.1 million reviews (1,126,453) for 1,100 apps, half paid and half free. Part of this is Pagano & Maalej's (2013) dataset.
- Google Play: 146,057 reviews for 40 apps (store "restrictive for collecting"; Table II lists "80 apps").
- In addition, 3 iOS and 3 Android top-100 apps with reviews from 2012–2014. Total collected: 1,303,182 (§III-B, Table II, preprint p. 3–4, ≈ pp. 118–119).
- Truth set of **4,400 reviews**: 1,000 random Apple and 1,000 random Google reviews, stratified 200 per star level, plus 400 for each of the 6 selected apps.
- Labelled counts (Table III): bug report 378, feature request 299, user experience 737, rating 2,721.

**Method.**
- Manual "peer" content analysis. Each review went to 2 of 10 paid CS master's students, who had a coding guide, a briefing and a coding tool.
- **Only reviews on which both coders agreed were used.** No kappa is reported (§III-B, preprint p. 4, ≈ p. 119).
- Classifiers: basic string matching, bag of words, NLP preprocessing (stopwords, lemmatization, bigrams, tense), metadata (star rating, length, tense, SentiStrength sentiment scores), and Naive Bayes, Decision Tree and MaxEnt, binary vs multiclass. 70:30 train/test split, one run, paired t-tests (§II, §III-B).

**Key findings.**
- Abstract: precision 70–95%, recall 80–90%.
- Whole dataset, Naive Bayes (§IV-B, preprint p. 5, ≈ p. 120): highest precision for ratings (90%), highest recall for bug reports (88%), highest F1 for user experience (80%). Bug reports were the hardest, with F1 70–72%.
- String matching was beaten by at least 10 percentage points. Metadata alone gave low precision. Stopword removal and lemmatization did not consistently help (§IV-A).
- Binary classifiers beat multiclass in all cases, and Naive Bayes was best (§IV-C, Table V).
- 150–200 training reviews per type was "a good size" (§IV-D).
- Apple-only data scored higher than Google data: feature request precision 95% with recall 84%, rating precision 97% with recall 94% (Table VI). The authors' explanation is a more homogeneous vocabulary and user group.
- The conclusion gives an overall range of "71% up to 97%" (§VIII).
- **Game-specific observation:** some gaming-app reviews were hard to classify as bug or feature, and a different scheme "focusing on scenarios or situations" might suit that category (§V-B, preprint p. 7, ≈ p. 122).

**Coding scheme (verbatim from §I, preprint p. 1, ≈ p. 116; use for the pilot codebook, not as essay quotes because they exceed 25 words):**
- **Bug report:** "Bug reports describe problems with the app which should be corrected, such as a crash, an erroneous behavior, or a performance issue."
- **Feature request:** "In feature requests, users ask for missing functionality (e.g., provided by other apps) or missing content (e.g., in catalogues and games), share ideas on how to improve the app in future releases by adding or changing features."
- **User experience:** "User experiences combine 'helpfulness' and 'feature information' content reported by Pagano and Maalej [27]. These reviews reflect the experience of users with the app and its features in certain situations. They can be seen as documentation of the app, its requirements, and features."
  - Underlying Pagano & Maalej (2013) topics (Table III): *helpfulness*, "scenario the app has proven helpful for", and *feature information*, "concrete feature or user interface".
- **Rating:** "Finally, ratings are simple text reflections of the numeric star rating. Ratings are less informative as they only include praise, dispraise, a distractive critique, or a dissuasion."
- **Multi-label:** "One review can belong to one or more types" (§III-A). For example, a crash report plus a request to add video clips is coded as both bug report and feature request.
- Keyword list for the string-matching baseline (Table I), useful as a sanity check for the LLM prompt:
  - Bug: bug, fix, problem, issue, defect, crash, solve.
  - Feature request: add, please, could, would, hope, improve, miss, need, prefer, request, should, suggest, want, wish.
  - User experience: help, support, assist, when, situation.
  - Rating: great, good, nice, very, cool, love, hate, bad, worst.

**Limitations.**
- Stated by the authors (§VI): coders can make mistakes, and reviews "often have low quality text and contain multiple overlapping types". The four types are only 4 of the 22 information types in Pagano & Maalej. Results "might not apply to other stores (e.g., Amazon)", to other languages, or to other review types such as hotels or movies.
- Critical reader:
  - Dropping disagreed reviews removes the hard cases, so precision and recall are likely optimistic for messy text. A pilot that keeps all items and reports kappa is the more conservative design.
  - The data is English-only and mobile-only.
  - The "rating" category is defined against a 1–5 star rating. Steam has only Recommended / Not Recommended (Lin et al., §2), Reddit posts have no rating, and Trustpilot has stars. The category and the star-rating metadata feature do not transfer directly to the pilot's sources.
  - One 70:30 run is reported (the 2016 version reports 10 runs, Table 4 caption).

**Quotes.**
- Quote: "some reviews for gaming apps are particularly hard to classify" (preprint p. 7, ≈ p. 122)
- Quote: "might not apply to other stores (e.g., Amazon) which have a different 'reviewing culture'" (preprint p. 8, ≈ p. 123)

### 2b. Journal extension, Requirements Engineering 21(3) 2016 **[read pp. 311–321 only]**

- Same 4,400-review truth set and four types. In the abstract, "ratings" become "text ratings" (p. 311).
- New in the excerpt I read:
  - A **third coder** resolved disagreements, so the gold set "contained only peer-agreed labels" (p. 316).
  - Results are means of 10 runs (Table 4 caption, p. 318).
  - Bigrams were added. Abstract: precision "up to 88–92%" and recall "up to 90–99%" (p. 311). User experience precision 92%, recall 99%, F1 92%. Bug reports: precision 89%, recall 98% (p. 317).
  - 100–150 reviews per type (200–300 per classifier with balanced classes) recommended for training (p. 318).
  - Apple vs Google bug-report F1 was 90% vs 80% (p. 318).
  - The abstract mentions nine practitioner interviews and a review-analytics tool (p. 311). That section was not read.
- Use: cite 2015 for the scheme (the pilot's anchor) and 2016 for the stronger numbers and the adjudication procedure. Check pp. 322–331 before quoting anything about deep learning, interviews or limitations from the journal version.

---

## 3. Lin, Bezemer, Zou & Hassan (2019): game reviews on Steam

**Aim.** Test whether game reviews share the characteristics of mobile app reviews, and so whether app-review conclusions and tools carry over to games. The authors describe it as the first SE study of game reviews (§1, preprint p. 2).

**Data.**
- Snapshot of all 8,025 Steam games on 7 Mar 2016. Games with fewer than 25 reviews were removed, leaving **6,224 games** (§3.1, p. 6).
- **10,954,956 reviews** in all languages: 9,393,546 positive and 1,561,410 negative. 6,768,768 were English (Table 2, p. 6).
- 98,823 news updates and 37,613 release notes. Owner and player history from Steam Spy, prices from Steam DB.
- A real-time crawler ran for one month to collect **28,159 reviews with accurate playtime** at posting. Steam otherwise shows playtime "until now" (§3.2, p. 7).
- Four comparison dimensions: positive vs negative, indie vs non-indie, early access vs not, free-to-play vs paid (§3.4, p. 8).

**Method.**
- Quantitative: Wilcoxon tests with Cliff's delta, the Coleman–Liau readability index, and a linear mixed-effects model for daily review counts (§4).
- Qualitative (RQ1): **472 English reviews**, at least 96 per dimension, coded by open coding by the first two authors independently. They disagreed (partially) on **85 of 472**, mostly over one extra label, and resolved this by discussion. **No kappa is reported** (§5.1, p. 20).
- They **did not reuse mobile-app taxonomies** because game reviews differ, and instead derived 6 categories (§5.1, p. 21).

**Key findings (how game reviews differ).**
- **Volume:** 96% of games receive a median of fewer than 10 reviews a day, a median of 2. Mobile apps receive 22, and the mobile Games category 31 (§4.1, pp. 11–12; the mobile figures come from Pagano & Maalej 2013).
- **Length:** "game reviews are longer than mobile app reviews". The median is 93 characters per game against 61 for mobile (p. 13).
  - Caution: the same section's heading says "a median length of 205 characters, or 30 words" (p. 12), and §5.2 gives an ungrouped median of 80 (p. 26). The figures use different aggregations, so state which one you cite.
- **Language:** games receive a median of 36% non-English reviews. Steam has a single global store, whereas mobile studies usually use the US store (p. 15).
- **Readability:** median Coleman–Liau index of 7.83 (about US grade 8), against 5.69 for a mobile dataset. Game reviews are significantly harder to read, with a large effect (p. 16).
- **Triggers:** sales events relate more strongly to review volume than updates do, unlike mobile apps, where reviews follow releases (§4.2, pp. 18–19).
- **Content (RQ1, Table 10, p. 22):** categories are Not helpful, Pro, Con, Bug, Suggestion and Video, and a review can carry several labels.
  - 42% of reviews carry valuable information (Pro, Con, Suggestion or Bug), against 35% "informative" in mobile reviews (p. 21).
  - Only **8% mention bugs, while 34% mention design cons**. In negative reviews it is 17% bugs and 57% cons, so "players value a well-designed gameplay over software quality" (p. 22).
  - 42% of bug-mentioning reviews are positive. 29% of positive reviews list cons.
  - Early-access reviews contain almost five times the suggestions (9% vs 2%) and more bugs (13% vs 8%) (p. 23).
  - Indie games receive more suggestions.
- **Playtime (RQ2):** median of **13.5 h** before a review. Positive reviews come at 15.5 h and negative at 6.6 h (pp. 24–25).
  - In 63 long-playtime negative reviews the complaints were about community, updates or DLC pricing. In 210 negative reviews at ≤0.1 h they were about severe bugs or bad design (p. 25).
  - Free-to-play reviews peak at about 1 h (p. 26).
  - The authors call playtime "a unique and helpful attribute" absent from mobile reviews (Abstract, p. 2; §5.3, p. 30).
- **Tool transfer:** two observations limit automated analysis, sarcastic language and game-specific terminology. "As a result, many automated techniques for analyzing natural language do not achieve a high accuracy on game reviews" (§5.3, p. 29). LDA "did not get meaningful topics" (§7.1, p. 32).
  - Note: the paper asserts this but reports no accuracy experiment to back it.

**Limitations.**
- Stated by the authors (§7): only English reviews were analysed for content. In-game review incentives may exist. The RQ1 sample of 472 gives a 95% confidence level with a ±5% interval. Playtime data covers only one month, and the findings are not causal. Steam Spy owner numbers are estimates. Findings may not generalise beyond Steam.
- Critical reader:
  - The data is from March 2016, before Steam's later review changes (not verified here, but worth a caveat).
  - The units are games, not tools. Coaching tools such as aim trainers on Steam are a different product type, where "game design" complaints become training-design complaints.
  - The six categories cannot be compared one-to-one with Maalej & Nabil (Table 9 maps them to Gu & Kim instead).
  - Coder agreement is reported only as a disagreement count.

**Quotes.**
- Quote: "(1) game reviews tend to contain sarcastic language and that (2) game reviews tend to contain game-specific terminology" (preprint p. 29, ≈ p. 198)
- Quote: "suggests that prior studies on mobile app reviews may need to be revisited" (Abstract, preprint p. 2, ≈ p. 171)
- Short heading usable as a quote: "Players complain more about game design than bugs." (preprint p. 22, ≈ p. 191)

---

## 4. Mallya, Ferrari, Zadenoori & Dąbrowski (2026), REFSQ 2026

**What is verified.**
- **Exact title:** "From Online User Feedback to Requirements: Evaluating Large Language Models for Classification and Specification Tasks".
- **Published in:** Guizzardi, R. and Araújo, J. (eds) *Requirements Engineering: Foundation for Software Quality. 32nd International Working Conference, REFSQ 2026, Poznań, Poland, March 23–26, 2026, Proceedings*. Lecture Notes in Computer Science. Springer Nature Switzerland, pp. 161–177. doi:10.1007/978-3-032-21423-2_11. Online 25 Mar 2026. Source: Crossref record of the chapter and the book DOI 10.1007/978-3-032-21423-2.
- **Preprint:** arXiv:2510.23055v1 [cs.SE], 27 Oct 2025. The running head inside the PDF reads "From Online User Feedback to Requirements: An Empirical Study".
- **Affiliations (arXiv):** Mallya and Dąbrowski at Lero, University of Limerick; Ferrari at University College Dublin; Zadenoori at University of Padova. The work grew out of Mallya's UL MSc thesis, supervised by Dąbrowski (Acknowledgments).
- **Not verified:** the LNCS volume number, and whether the LNCS text or numbers differ from arXiv v1. All numbers below are from arXiv v1.

**Aim.** Evaluate lightweight open-source LLMs on three RE tasks using online user feedback (§1, p. 2):
- RQ1: classify feedback by NFR type.
- RQ2: classify feedback by user-request type.
- RQ3: generate requirements specifications.

**Data and method.**
- **Models:** Llama 2 (7B), Llama 3 (8B), Mistral (7B), Gemma 2 (9B) and Phi-3 Mini (3.8B), all run locally on an RTX 4050 6 GB GPU (Table 1, p. 4; §4.4, p. 7).
- **Prompting:** zero-shot, few-shot and chain-of-thought for classification. Constraint-based and role-based prompts were added for specification. Temperature 0, 3 runs each, means reported (§4.4).
- **User-request dataset:** builds on Chen et al. 2014 and Maalej et al. 2016, with additions from Jha & Mahmoud. About 10 mobile apps in more than 10 categories, from both stores. **2,912 reviews annotated as feature request, bug report or other** (§4.2, p. 6). Note this is three classes, not Maalej & Nabil's four: user experience and rating collapse into "other".
- **NFR dataset:** Lu & Liang 2017, about 11,000 reviews from 2 apps (books and communications). 4,000 review sentences annotated into five NFR categories (§4.2, p. 6).
- **Test sizes:** 512 reviews for user requests and 1,278 for NFRs, judging by the runtimes reported (§4.4, p. 7).
- **Evaluation:** precision, recall and F1, per class and macro. RQ3 used 90 reviews, and outputs were rated on a 1–5 rubric **by the first author alone** (§4.4, p. 8).

**Key findings.**
- **RQ2, user request:** average F1 was 0.59 zero-shot, 0.68 few-shot and 0.64 chain-of-thought. The best was Llama 3 few-shot: P = 0.72, R = 0.75, F1 = 0.74. The overall range was 0.32 to 0.74, with Llama 2 zero-shot lowest (Table 5, p. 10).
- **RQ1, NFR:** average F1 was 0.47, 0.49 and 0.51 for the three strategies. The best was Gemma chain-of-thought: P = 0.53, R = 0.57, F1 = 0.55 (Table 4, p. 9).
- **RQ3, specification:** mean quality 3.1/5 (SD 0.8). The best scores, 3.6, went to Llama 3 with chain-of-thought and Mistral with few-shot. Clarity and completeness scored well; fidelity and conciseness were weaker (2–3). The models "occasionally fabricated requirements" (pp. 10–11).
- **Discussion:** "In several tasks, their performance is similar to earlier ML approaches" (p. 12). Lightweight LLMs "cannot yet replace human analysts" (p. 12).

**Limitations.**
- Stated by the authors (§7, p. 12):
  - A single evaluator rated specifications, with no reliability check.
  - "An app review represents only one feedback type", and results may not generalise to other contexts.
  - Larger models may differ.
  - No inferential tests were run, so the results are exploratory.
- Critical reader:
  - Mobile app reviews only, by definition ("This study focuses on app reviews, a form of user feedback from mobile platforms", p. 3). There is no game, forum or Reddit data, and only English.
  - Only small open models were tested, not GPT-class models, so these F1s are a floor rather than the state of the art.
  - The user-request scheme drops user experience and rating, the two categories most relevant to a "complaints" sub-RQ.
  - The paper reports no kappa for the gold labels it inherits.
  - Reference [24] in arXiv v1 cites Maalej et al.'s "On the automatic classification of app reviews" as RE 2016, pp. 49–58, doi:10.1109/RE.2016.23. That DOI resolves on Crossref to a different paper (Lutz, "Requirements for Molecular Programmed Nanosystems (Keynote)"). The correct venue is Requirements Engineering 21(3), 311–331. Do not copy that reference.

**Quotes.**
- Quote: "This study focuses on app reviews, a form of user feedback from mobile platforms (e.g., Google Play Store)." (arXiv p. 3)
- Quote: "Their moderate precision and recall make them unreliable for use without supervision." (arXiv p. 12)

---

## 5. Supporting papers

### Pagano & Maalej (2013), RE 2013 (read in full, authors' version)
- **Data:** 1,126,453 reviews from 1,100 Apple App Store apps (550 free, 550 paid) (§II-C).
- **Volume:** on average 22.09 reviews per app per day (36.87 free, 7.18 paid). The Games category had the highest median daily feedback, 31.24 (§III-A).
- **Length:** median 61 characters (mean 106.09). Most feedback comes shortly after a release (Abstract, §III-A).
- **Content:** 528 stratified reviews, then 1,100, coded by two researchers. This produced **17 topics**, of which praise was 75.36%, helpfulness 22.45%, feature information 14.45%, shortcoming 13.27%, bug report 10.00% and feature request 6.91% (Table III).
- The topics group into themes: rating 77.82%, user experience 32.64%, requirements 30.91%, community 13.27% (Table IV). This is the parent taxonomy of Maalej & Nabil's four types.
- **Method notes:** they coded manually because of sarcasm ("I lost all my phone contacts. Great, thank you!"). They report results only "where the agreements were over 90%". No kappa (§III-B, §V).
- Quote: "Negative feedback such as shortcomings is typically destructive and misses context details and user experience." (Abstract)

### Guzman & Maalej (2014), RE 2014 (read in full, authors' version)
- **Method:** automatic feature extraction (collocations), sentiment (SentiStrength) and LDA grouping.
- **Data:** 32,210 reviews from 7 iOS and Android apps, including AngryBirds (Games), compared with 2,800 manually peer-coded reviews. Average precision was 0.59 and recall 0.51 (Abstract).
- **Game evidence:** the iOS game app gave the worst results and the most coder disagreement (§V-A, preprint p. 7, ≈ p. 159).
- Quote: "lowest precision and recall for AngryBirds, an iOS game, which also resulted in the largest amount of disagreement" (preprint p. 7, ≈ p. 159)

### Groen et al. (2017), IEEE Software (read in full, authors' version)
- **Position/landscape paper** (not empirical) on crowd-based RE (CrowdRE). Defined as "an umbrella term for automated or semiautomated approaches to gather and analyze information from a crowd to derive validated user requirements" (intro).
- **Channels:** app stores, product forums and social media such as Twitter ("Eliciting Feedback").
- **Challenges** ("Challenges: Analyzing Feedback"): anonymous users make subgroups hard to identify, so minority groups may be overlooked. Techniques struggle to identify all relevant data and to estimate the quality of their analysis.
- Quote: "exclusively focusing on the frequency of, for example, certain topics can cause important results to be overlooked" ("Challenges: Analyzing Feedback")
- **Use:** justifies counting categories with caution and reporting qualitative examples. Also justifies sources beyond app stores (forums, social media) for the pilot.

### LLM and transformer classification of app reviews (2023–2026, peer-reviewed)

**Wei, Courbis, Lambolais, Xu, Bernard & Dray (2023), ICTAI 2023, pp. 898–904** (read in full, arXiv)
- **Tool:** Mini-BAR, which classifies reviews zero-shot with gpt-3.5-turbo into feature request, problem report and irrelevant, then clusters, summarises and ranks them.
- **Data:** 12,000 annotated Google Play reviews (6,000 English, 6,000 French) from 3 Health & Fitness apps (Garmin Connect, Huawei Health, Samsung Health). Four authors annotated, the first author reviewed, and disagreements were settled by discussion. **No kappa** (§III-A, §IV).
- **Results (Table III):**
  - ChatGPT zero-shot weighted F1 was 0.852 (English) and 0.863 (French). Fine-tuned transformers did better: XLM-R scored 0.92 (English) and CamemBERT 0.929 (French).
  - ChatGPT's feature-request recall was only 0.50 (English) and 0.473 (French). The authors explain that users often express desired features "by criticizing existing ones or complaining about missing functionalities" (§III-A, arXiv p. 4).
  - Open-source Guanaco-33B scored 0.774 and 0.739.
- **Stated limitations:** one app category; annotation subjectivity; ChatGPT cost, privacy and availability (§IV).
- **Use:** LLM zero-shot classification is close to, but below, fine-tuned models. It is weakest on feature requests, the category where "complaint" and "request" blur. This bears directly on the complaints sub-RQ.

**Hadi & Fard (2023), EMSE 28(4) 88** **[abstract and introduction only]**
- **Comparison:** four pre-trained transformer models (PTMs) against prior approaches on six labelled datasets from Google Play, Apple App Store and Twitter. D4 is Maalej & Nabil's 4,400 reviews.
- **Results (Introduction, findings summary):** PTMs beat prior approaches by about 3 to 15% across datasets. Domain-pretrained "custom PTMs" improve micro-F1 by a further 0.8 to 2.2%. In the multi-resource setting (train on one platform, test on another), ensemble and word-embedding deep-learning models scored higher than PTMs (Abstract).
- **Use:** the middle step of the progression (classic ML, then transformers, then LLMs). The cross-platform result is the relevant caution: models trained on one feedback source do not transfer cleanly to another.

---

## 6. Synthesis for Theme C

**Agreement**
- User reviews carry requirements-relevant information: bugs, feature requests and usage experience. This is established on app stores by Pagano & Maalej (2013) and Maalej & Nabil (2015), and scaled to 182 studies by Dąbrowski et al. (2022). Lin et al. (2019) confirm it for Steam: 42% of reviews are informative.
- Classification is the core technique. It is 58% of all app-review analyses (Dąbrowski et al., 2022, pp. 11–12), and Maalej & Nabil's four-type scheme is widely reused: their dataset is D4 in Hadi & Fard (2023) and part of Mallya et al.'s user-request set. The SLR itself does not rank schemes by reuse.
- Every paper still relies on manual, multi-coder labelling for its ground truth.

**Tension**
- **Reported accuracy depends on how ground truth is built.**
  - Maalej & Nabil drop disagreed items and report 70–97% (2015) and up to 99% recall (2016).
  - Mallya et al. report F1 of 0.59–0.68 for lightweight LLMs on a three-class version.
  - Wei et al. find zero-shot ChatGPT at 0.85 weighted F1 but 0.50 recall on feature requests.
  - These figures use different schemes, datasets and agreement handling, so they cannot be compared directly. Dąbrowski et al. (2022, p. 39) make the same point: results were too heterogeneous for meta-analysis.
- **Taxonomy fit.** App-review schemes assume star ratings and functional "features". Lin et al. abandoned mobile taxonomies for Steam and found game reviews dominated by design cons (34%) over bugs (8%). Guzman & Maalej (2014) and Maalej & Nabil (2015) both flagged game apps as the hardest category. The authors of the most-cited scheme thus already suspected it fits games poorly.

**Progression (manual → ML → transformers → LLM)**
1. **Manual content analysis** on samples of about 500–1,100 reviews (Pagano & Maalej 2013; Lin et al. 2019 RQ1).
2. **Feature-engineered supervised ML**: Naive Bayes with bag of words plus metadata (Maalej & Nabil 2015). Naive Bayes is the most used algorithm in the SLR (24% of studies).
3. **Pre-trained transformers**: 3–15% better than earlier methods, but weaker across platforms (Hadi & Fard 2023).
4. **LLMs**: zero- or few-shot, needing no training set. Close to but below fine-tuned models (Wei et al. 2023). Moderate F1 with small open models, plus fabrication risk in generation (Mallya et al. 2026).
- Each step reduces the labelling cost that Dąbrowski et al. (2022, §4.10) identify as the bottleneck. None removes the need for a human-labelled reference set to evaluate against. That is why the pilot compares the LLM to two human coders, not the reverse.

## 7. Critical points with evidence (pick 3–4 for the essay)

1. **Platform bias: the evidence base is mobile app stores.** 84% of annotated datasets come from Google Play and Apple (Dąbrowski et al., 2022, p. 35). Mallya et al. define their scope as mobile app reviews (p. 3). Wei et al. use three health apps. The SLR text contains no mention of Steam, and "game" appears only in one reference title. Lin et al. (2019) is outside the review's 182 papers.
2. **Game reviews differ in ways that break the tools.** They differ in length (93 vs 61 characters), readability (CLI 7.83 vs 5.69), language (36% non-English per game), triggers (sales rather than updates) and a playtime attribute. Sarcasm and game jargon defeat automated techniques, and LDA failed (Lin et al., 2019, pp. 13–16, 29, 32). Two earlier studies independently found game apps the hardest to classify (Maalej & Nabil, 2015, §V-B; Guzman & Maalej, 2014, §V-A).
3. **Reliability reporting is weak, so the pilot's kappa is a contribution, not a formality.** Only 25% of evaluated studies report annotation quality (Dąbrowski et al., 2022, p. 34). Maalej & Nabil (2015) discard disagreements and report no kappa. Lin et al. report only "85 of 472" disagreements. Pagano & Maalej report only "agreements over 90%". Wei et al. resolve by consensus.
4. **English-only and negativity effects.** Maalej & Nabil (2015, §VI) and Lin et al. (2019, §7.1) analyse only English content. Lin et al. show that negative game reviews over-represent cons (57%) and bugs (17%), but that positive reviews still hold 29% cons (p. 22). Sampling only negative posts, as complaint-heavy Reddit threads might give, would skew category counts. Groen et al. (2017) warn that frequency-only analysis can hide important results.
5. **(Optional) LLM evidence is young and model-dependent.** Lightweight models reached F1 0.47–0.68 (Mallya et al., 2026); ChatGPT reached 0.85 but missed half the feature requests (Wei et al., 2023). Neither tested game or forum text.

## 8. How Theme C leads to the gap and justifies the pilot

- **Established:** mining public feedback is a mature, validated RE method with a reusable four-type scheme (Maalej & Nabil, 2015) and a large evidence base (182 studies; Dąbrowski et al., 2022). LLMs now make classification cheap enough for small studies (Mallya et al., 2026; Wei et al., 2023).
- **Not established:**
  - (a) Whether the scheme holds outside mobile stores. The only game-review study rejected it (Lin et al., 2019), and the scheme's own authors flagged games as hard.
  - (b) Any application to esports coaching tools, or to timing-based distinctions such as in-game vs post-match. Lin's playtime finding (negative reviews come earlier, at 6.6 h vs 15.5 h) shows that *when* feedback is given changes *what* it says. That points towards the in-game vs post-match tag, but no study codes for it.
  - (c) How reliable human coding is on such text. Reliability is rarely reported (25%).
- **Pilot design, mapped to the literature:**

  | Pilot step | Answers |
  | --- | --- |
  | Maalej & Nabil categories applied first | Tests transfer of the standard scheme (gap a) |
  | Esports codes and the in-game/post-match tag | Addresses the taxonomy misfit Lin et al. found, and gap b |
  | Mixed sources (Reddit, Trustpilot, store pages) | Responds to the app-store bias; follows CrowdRE's multi-channel view (Groen et al., 2017) |
  | Cohen's kappa between two coders, keeping disagreements | Answers the reliability gap (Dąbrowski et al., 2022, p. 34) rather than dropping hard cases as Maalej & Nabil did |
  | LLM classifier compared with the human labels | Extends Mallya et al. (2026) and Wei et al. (2023) to a new domain, with the human set as reference |
  | Small sample (~90–120) | Consistent with manual-analysis norms (Lin: 472 for 6 categories; Maalej & Nabil: 150–200 per type for training), but say plainly that it is a feasibility pilot, not a classifier benchmark |

- **Sub-RQ hook** (which categories attract complaints): Lin et al. found design cons outnumber bugs about 4:1 in games. Wei et al. found that complaints and feature requests blur for LLMs. Either result transferring to coaching tools would be a finding.

## 9. Harvard references

Dąbrowski, J., Letier, E., Perini, A. and Susi, A. (2022) 'Analysing app reviews for software engineering: a systematic literature review', *Empirical Software Engineering*, 27(2), article 43. doi:10.1007/s10664-021-10065-7.

Groen, E.C., Seyff, N., Ali, R., Dalpiaz, F., Doerr, J., Guzman, E., Hosseini, M., Marco, J., Oriol, M., Perini, A. and Stade, M. (2017) 'The crowd in requirements engineering: the landscape and challenges', *IEEE Software*, 34(2), pp. 44–52. doi:10.1109/MS.2017.33.

Guzman, E. and Maalej, W. (2014) 'How do users like this feature? A fine grained sentiment analysis of app reviews', in *2014 IEEE 22nd International Requirements Engineering Conference (RE)*. Karlskrona: IEEE, pp. 153–162. doi:10.1109/RE.2014.6912257.

Hadi, M.A. and Fard, F.H. (2023) 'Evaluating pre-trained models for user feedback analysis in software engineering: a study on classification of app-reviews', *Empirical Software Engineering*, 28(4), article 88. doi:10.1007/s10664-023-10314-x.

Lin, D., Bezemer, C.-P., Zou, Y. and Hassan, A.E. (2019) 'An empirical study of game reviews on the Steam platform', *Empirical Software Engineering*, 24(1), pp. 170–207. doi:10.1007/s10664-018-9627-4.

Maalej, W., Kurtanović, Z., Nabil, H. and Stanik, C. (2016) 'On the automatic classification of app reviews', *Requirements Engineering*, 21(3), pp. 311–331. doi:10.1007/s00766-016-0251-9.

Maalej, W. and Nabil, H. (2015) 'Bug report, feature request, or simply praise? On automatically classifying app reviews', in *2015 IEEE 23rd International Requirements Engineering Conference (RE)*. Ottawa: IEEE, pp. 116–125. doi:10.1109/RE.2015.7320414.

Mallya, M.A., Ferrari, A., Zadenoori, M.A. and Dąbrowski, J. (2026) 'From online user feedback to requirements: evaluating large language models for classification and specification tasks', in Guizzardi, R. and Araújo, J. (eds) *Requirements Engineering: Foundation for Software Quality. REFSQ 2026*. Lecture Notes in Computer Science. Cham: Springer, pp. 161–177. doi:10.1007/978-3-032-21423-2_11. Preprint: arXiv:2510.23055.

Pagano, D. and Maalej, W. (2013) 'User feedback in the AppStore: an empirical study', in *2013 21st IEEE International Requirements Engineering Conference (RE)*. Rio de Janeiro: IEEE, pp. 125–134. doi:10.1109/RE.2013.6636712.

Wei, J., Courbis, A.-L., Lambolais, T., Xu, B., Bernard, P.L. and Dray, G. (2023) 'Zero-shot bilingual app reviews mining with large language models', in *2023 IEEE 35th International Conference on Tools with Artificial Intelligence (ICTAI)*. IEEE, pp. 898–904. doi:10.1109/ICTAI59109.2023.00135.

Notes on the references:
- Conference locations (Karlskrona, Ottawa, Rio de Janeiro) are from my own knowledge of the RE series, not from Crossref. Drop them if your style guide does not need them.
- "Cham" is Springer Nature Switzerland's usual imprint location (Crossref gives the publisher name only).
- Lin et al. appeared online in 2018 but the issue is 2019, so cite it as 2019.
