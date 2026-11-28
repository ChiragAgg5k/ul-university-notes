# Research plan: method notes

Notes for the "Preliminary research plan" section (≤5 paragraphs, about 450 words, 10 marks). Not essay text: write every sentence yourself and log this AI-assisted search in the AI declaration.

Checked 28 Nov 2026. Every DOI below resolved on `api.crossref.org/works/<doi>` that day. Numbers and section references marked **[read]** come from the full text (author preprint or open-access copy); **[abstract]** means only the abstract was read; **[check]** means not verified, so look it up before you write it down. Page numbers are only given where I saw them.

Key finding from the check: **Mallya et al. (2026) is now on Crossref** (REFSQ 2026, LNCS, pp. 161–177, doi:10.1007/978-3-032-21423-2_11). Update reference 12 in [PLAN.md](../PLAN.md). Two of its authors are at the University of Limerick (Lero).

## Paragraph 1: Design

**Must state**
- The design is mixed methods and names the type, with one sentence on why.
- The two strands, their order, and which one answers which question: mining answers the main RQ and the sub-RQ (what is asked for, how often, which categories carry complaints); interviews confirm and rank.
- How the strands connect: the interview guide is built from the mining results.

**Parameters**
- **Design type: sequential explanatory (QUAN → qual).** Mining ends in counts (category frequencies, the real-time/post-match split, complaint rates per category), so the first strand is quantitative in its output even though coding is qualitative. The interviews then explain and confirm those counts. Do not call it "exploratory sequential": in Easterbrook et al. that is qualitative first, then a quantitative test.
- Priority: the mining strand is the main one; interviews are the smaller follow-up.
- Alternative if you want to stress the qualitative coding: say "qualitative content analysis with quantification, followed by validating interviews". Pick one label and use it throughout.

**Sources**
1. Easterbrook, S., Singer, J., Storey, M.-A. and Damian, D. (2008) 'Selecting empirical methods for software engineering research', in Shull, F., Singer, J. and Sjøberg, D.I.K. (eds) *Guide to Advanced Empirical Software Engineering*. London: Springer, pp. 285–311. doi:10.1007/978-1-84800-044-5_11.
   - **[read, author preprint §5.6 "Mixed-Methods Approaches"]** Defines three strategies after Creswell (2002): *sequential explanatory* (quantitative then qualitative, "to use qualitative results to assist in explaining and interpreting the findings of a quantitative study"), *sequential exploratory* (qualitative then quantitative) and *concurrent triangulation*. Also notes the cost: "extensive data collection" and the need to know both kinds of method. Book chapter: page of §5.6 in the printed book not checked.
2. Storey, M.-A., Ernst, N.A., Williams, C. and Kalliamvakou, E. (2020) 'The who, what, how of software engineering research: a socio-technical framework', *Empirical Software Engineering*, 25(5), pp. 4097–4129. doi:10.1007/s10664-020-09858-z.
   - **[check]** Use for the argument that SE research about tools should involve the human actors who use them (here, players), not only artefacts. No abstract was available; read before citing.
3. Creswell, J.W. and Plano Clark, V.L. (2018) *Designing and Conducting Mixed Methods Research*. 3rd edn. Thousand Oaks, CA: SAGE. **[check: no DOI; book]** The original source of the design names. Cite only if you have read the chapter on core designs; otherwise Easterbrook et al. is enough.

## Paragraph 2: Data

**Must state**
- Sources (platforms), tools, games, date window.
- Sampling rule, inclusion and exclusion criteria, unit of analysis, de-duplication.
- That data is public and collected without contacting anyone (link to paragraph 4 or 5 on ethics).

**Parameters (recommended values; you choose the final ones)**
- **Games:** 2–3 titles from at most two genres, e.g. League of Legends and VALORANT (both Riot, so one set of tool rules) plus one Valve title (CS2). Game-specific competence (Nagorsky & Wiemeyer 2020, already in SOURCES.md) is the reason to stratify by game.
- **Tools:** 5–6, chosen to cover both phases: at least two with a live overlay and at least two post-match only. A tool counts if it advertises AI or automated analysis.
- **Platforms:** app-store or storefront reviews (e.g. Overwolf, Trustpilot), Reddit (tool and game subreddits) and the tool's own forum or Discord where public. Using several channels is justified by Tizard et al. (2020): different people give feedback on different channels.
- **Date window:** a fixed 24-month window, e.g. 1 Oct 2024 to 30 Sep 2026. Reason for that end date: Riot's memory-access notice (29 Sep 2026, effective 6 Oct 2026, see [tools-and-policies.md](tools-and-policies.md)) changes which live tools are allowed, so feedback after it is a different population. Either end before it or split the window at it and report both.
- **Sampling:** stratified by tool and platform. Collect all items in the window; if a stratum is too large to code by hand, draw a simple random sample of fixed size per stratum (state the size and the random seed).
- **Inclusion:** English; about the named tool; mentions at least one feature, problem or wish (the pilot rule). Iqbal et al. (2021) found only about 54% of Reddit posts about apps contained useful information, so expect to discard roughly half.
- **Exclusion:** posts by the tool's own staff, affiliate or promotional posts, bot posts, deleted or removed posts, items with no text beyond a star rating.
- **Duplicates:** remove exact duplicates and cross-posts (same text, same author, different place); keep the earliest. Do not merge near-duplicates from different users: repeated complaints are the signal for the sub-RQ.
- **Unit of analysis:** the whole post or review, with multi-label coding (one post can be a bug report and a feature request). Tizard et al. (2019) found forum posts carry more context than app reviews, so sentence-level splitting would lose it.
- **Record per item:** pseudonymous ID (R001…), tool, game, platform, date, rating if any, text. No username or URL in the analysis file.

**Sources**
1. Iqbal, T., Khan, M., Taveter, K. and Seyff, N. (2021) 'Mining Reddit as a new source for software requirements', in *2021 IEEE 29th International Requirements Engineering Conference (RE)*. IEEE, pp. 128–138. doi:10.1109/RE51729.2021.00019.
   - **[abstract]** Reddit as an RE source that complements app stores; "almost 54% of posts contain useful information"; classification into bug reports, feature related and irrelevant (SVM F1 84%).
2. Tizard, J., Wang, H., Yohannes, L. and Blincoe, K. (2019) 'Can a conversation paint a picture? Mining requirements in software forums', in *2019 IEEE 27th International Requirements Engineering Conference (RE)*. IEEE, pp. 17–27. doi:10.1109/RE.2019.00014.
   - **[abstract]** Product forums are a rich source; their content differs from app stores and Twitter (18 information types); an app-store classifier did not transfer to forum data. Supports mining forums and not reusing app-store categories unchanged.
3. Tizard, J., Rietz, T. and Blincoe, K. (2020) 'Voice of the users: a demographic study of software feedback behaviour', in *2020 IEEE 28th International Requirements Engineering Conference (RE)*. IEEE, pp. 55–65. doi:10.1109/RE48521.2020.00018.
   - **[abstract]** Survey of 1,040 users: who gives feedback differs significantly by channel (gender, age and so on); use all channels for a fuller view. Use here for multi-platform sampling and again in paragraph 5 for self-selection. (Journal extension: Tizard, J., Rietz, T., Liu, X. and Blincoe, K. (2021) *Requirements Engineering*, 26(4)? **[check issue]**, pp. 293–315, doi:10.1007/s00766-021-00357-1; abstract not read.)

Optional, if you need an app-store sampling source: Martin, W., Harman, M., Jia, Y., Sarro, F. and Zhang, Y. (2015) 'The app sampling problem for app store mining', in *2015 IEEE/ACM 12th Working Conference on Mining Software Repositories*. IEEE, pp. 123–133. doi:10.1109/MSR.2015.19. **[abstract]** Studying a subset of apps causes sampling bias; partitions differ significantly on price, rating and rank.

## Paragraph 3: Analysis

**Must state**
- Two-stage codebook: deductive (Maalej & Nabil 2015: bug report, feature request, user experience, rating), then inductive esports codes (feedback timing, accuracy and trust, distraction and overlay, performance, personalisation, privacy and fair play, cost), plus a phase tag (in-game, post-match, both).
- How reliability is measured, the threshold, and what happens below it.
- How the LLM scales the coding and how it is checked.
- How the sub-RQ is answered (e.g. share of items per category that are complaints, i.e. negative or bug-report items).

**Parameters**
- **Approach name:** this is *directed (deductive) content analysis* plus inductive codes, not pure thematic analysis. Hsieh & Shannon (2005) fits better than Braun & Clarke (2006), whose method is inductive theme building. Cruzes & Dybå (2011) is for synthesising *studies* in a systematic review, so it does not fit primary feedback data; leave it out.
- **Reliability sample:** both coders independently code the same random subset before splitting the rest. Suggest at least 10–20% of the corpus and not fewer than about 100 items; no source checked for that figure, so present it as your choice.
- **Statistic:** Cohen's kappa for two coders per label (binary per code, since coding is multi-label). Use Krippendorff's alpha if you have more than two coders, missing codes, or want one statistic across coders and the LLM (Hayes & Krippendorff 2007; Ahmed et al. 2025 use alpha for human–model comparisons).
- **Threshold:** κ ≥ 0.61 ("substantial", Landis & Koch 1977) or α ≥ 0.800 (Krippendorff 2004; 0.667–0.800 only for tentative conclusions). If below: revise the codebook definitions, discuss disagreements to agreement (negotiated agreement, Garrison et al. 2006), and recode a fresh subset. Report agreement before negotiation, not after.
- **LLM procedure:**
  - Model: an open-weight model run locally (e.g. Llama 3 8B or Mistral 7B, as in Mallya et al.), so feedback text never leaves your machine. Record exact model name, version and run date.
  - Settings: temperature 0, fixed seed, three runs per item, majority label (Mallya et al. used temperature 0, fixed seed and three runs).
  - Prompt: few-shot with codebook definitions and examples from the human-coded set (few-shot was best on user-request classification in Mallya et al. and in Binkhonain & Alfayez). Freeze the prompt before the test set.
  - Check: compare LLM labels with the human-agreed labels on a held-out set the prompt never saw; report per-class precision, recall, macro-F1 and human–LLM kappa. Accept the LLM for a code only if human–LLM agreement is close to human–human agreement (Ahmed et al. 2025's test); otherwise code that category by hand.
  - Expectation to set: Mallya et al. report F1 about 0.47–0.68 for small open models on app feedback, so some categories will likely stay manual.

**Sources**
1. Maalej, W. and Nabil, H. (2015) already in the reference list (RE 2015, pp. 116–125, doi:10.1109/RE.2015.7320414). The four starting categories. **Do not add another Maalej paper** (see the limit note below).
2. Mallya, M.A., Ferrari, A., Zadenoori, M.A. and Dąbrowski, J. (2026) 'From online user feedback to requirements: evaluating large language models for classification and specification tasks', in *Requirements Engineering: Foundation for Software Quality (REFSQ 2026)*. Lecture Notes in Computer Science. Cham: Springer, pp. 161–177. doi:10.1007/978-3-032-21423-2_11. **[check LNCS volume number and editors on the Springer page]**
   - **[read, arXiv:2510.23055 preprint; check the published numbers match]** Five lightweight open-source LLMs (Llama 2, Llama 3, Mistral, Gemma 2, Phi-3 Mini); user-request dataset of 2,912 reviews labelled feature request, bug report, other; temperature 0, fixed seed, three runs per task (§4.4); RQ2 user-request classification average F1 0.59 zero-shot, 0.68 few-shot, 0.64 chain-of-thought, best Llama 3 few-shot F1 0.74; NFR classification F1 about 0.47–0.51 (RQ1). Threats to validity in §7.
3. Ahmed, T., Devanbu, P., Treude, C. and Pradel, M. (2025) 'Can LLMs replace manual annotation of software engineering artifacts?', in *2025 IEEE/ACM 22nd International Conference on Mining Software Repositories (MSR)*. IEEE, pp. 526–538. doi:10.1109/MSR66628.2025.00086.
   - **[read, arXiv:2408.05534 preprint]** Six LLMs on ten SE annotation tasks; human–model agreement can equal or approach human–human agreement on some tasks (e.g. 0.49 vs 0.52 mean alpha on one task) but not all; model–model agreement predicts whether a task suits LLMs; uses Krippendorff's alpha throughout. Supports the "accept only where agreement matches humans" rule.

Reliability sources (pick one or two):
4. Landis, J.R. and Koch, G.G. (1977) 'The measurement of observer agreement for categorical data', *Biometrics*, 33(1), pp. 159–174. doi:10.2307/2529310. Kappa bands: 0.41–0.60 moderate, 0.61–0.80 substantial, 0.81–1.00 almost perfect. **[check: bands and page from memory; JSTOR, page 165 likely]**. The authors call the bands arbitrary; say so.
5. Krippendorff, K. (2004) 'Reliability in content analysis: some common misconceptions and recommendations', *Human Communication Research*, 30(3), pp. 411–433. doi:10.1111/j.1468-2958.2004.tb00738.x.
   - **[read, author manuscript, recommendation (iii)]** Require α ≥ .800, and α ≥ .667 "where tentative conclusions are still acceptable"; test every distinction that matters and report the lowest; "there are no magical numbers". Journal page not checked.
6. Hsieh, H.-F. and Shannon, S.E. (2005) 'Three approaches to qualitative content analysis', *Qualitative Health Research*, 15(9), pp. 1277–1288. doi:10.1177/1049732305276687. **[check]** Directed content analysis starts from existing theory or categories; fits stage 1.
7. Garrison, D.R., Cleveland-Innes, M., Koole, M. and Kappelman, J. (2006) 'Revisiting methodological issues in transcript analysis: negotiated coding and reliability', *The Internet and Higher Education*, 9(1), pp. 1–8. doi:10.1016/j.iheduc.2005.11.001. **[check]** Negotiated coding. Optional.

Also verified, use if needed: Braun, V. and Clarke, V. (2006) 'Using thematic analysis in psychology', *Qualitative Research in Psychology*, 3(2), pp. 77–101, doi:10.1191/1478088706qp063oa (for the interview analysis, not the mining); McDonald, N., Schoenebeck, S. and Forte, A. (2019) 'Reliability and inter-rater reliability in qualitative research', *PACM HCI*, 3(CSCW), pp. 1–23, doi:10.1145/3359174 (**[abstract]** when IRR is and is not appropriate); Binkhonain, M. and Alfayez, R. (2025) 'Are prompts all you need? Evaluating prompt-based large language models (LLM)s for software requirements classification', *Requirements Engineering*, 30(4), pp. 423–443, doi:10.1007/s00766-025-00451-8 (**[read, preprint abstract]** few-shot LLMs match or beat a fine-tuned model on PROMISE and SecReq; persona and CoT can help, so the prompt technique changes results); Gilardi, F., Alizadeh, M. and Kubli, M. (2023) 'ChatGPT outperforms crowd workers for text-annotation tasks', *PNAS*, 120(30), e2305016120, doi:10.1073/pnas.2305016120 (**[abstract]** not SE; tweets and news).

## Paragraph 4: Validation (interviews)

**Must state**
- Who (players and coaches), how many, how recruited, inclusion criteria (plays the chosen games at a stated level, has used at least one coaching tool).
- Interview form: semi-structured, online, about 30–45 minutes, guide built from the mining results.
- The ranking method and what "confirm" means (e.g. each category kept, dropped or merged).
- Ethics approval before recruiting (UL Faculty Research Ethics Committee **[check the exact committee name for your faculty]**), informed consent, withdrawal, storage.

**Parameters**
- **Sample size:** 8–10 is defensible only because the interviews *validate a fixed list*, not discover new themes. Saturation studies put discovery at about 12 interviews (Guest et al. 2006) or 9–17 (Hennink & Kaiser 2022) for *homogeneous* groups; players and coaches are two groups, so either raise it to about 12 (e.g. 8 players, 4 coaches) or say plainly that 8–10 limits the coach view.
- **Recruitment:** purposive, through university esports societies and public Discord servers (with moderator permission). Do not recruit people found in the mined data: that links the two datasets and breaks the anonymity in paragraph 2.
- **Ranking method:** pairwise comparison with AHP over the 7 esports categories, done separately for in-game and post-match. 7 items need n(n−1)/2 = 21 comparisons per person per phase, which fits in an interview; AHP gives a consistency ratio, so careless answers show up. Alternative if time is short: 100-point (cumulative) voting.
- MoSCoW: no peer-reviewed origin found (it comes from DSDM practice guidance), so avoid it or cite a textbook. Kano needs a paired functional/dysfunctional questionnaire per feature; interesting for "must-be vs attractive" in live tools, but longer.

**Sources**
1. Guest, G., Bunce, A. and Johnson, L. (2006) 'How many interviews are enough? An experiment with data saturation and variability', *Field Methods*, 18(1), pp. 59–82. doi:10.1177/1525822X05279903.
   - **[abstract]** 60 interviews; saturation within the first 12; basic elements of metathemes present by 6.
2. Hennink, M. and Kaiser, B.N. (2022) 'Sample sizes for saturation in qualitative research: a systematic review of empirical tests', *Social Science & Medicine*, 292, 114523. doi:10.1016/j.socscimed.2021.114523.
   - **[abstract]** 23 studies; saturation at 9–17 interviews, mostly with homogeneous populations and narrow objectives; heterogeneous samples need more.
3. Karlsson, J., Wohlin, C. and Regnell, B. (1998) 'An evaluation of methods for prioritizing software requirements', *Information and Software Technology*, 39(14–15), pp. 939–947. doi:10.1016/S0950-5849(97)00053-0.
   - **[read, author copy, abstract and §3.1]** Six prioritisation methods compared; AHP "the most promising method, although it may be problematic to scale-up"; AHP needs n(n−1)/2 pairwise comparisons; in industry it gave reliable results and built consensus.

Optional: Achimugu, P., Selamat, A., Ibrahim, R. and Mahrin, M.N. (2014) 'A systematic literature review of software requirements prioritization research', *Information and Software Technology*, 56(6), pp. 568–585, doi:10.1016/j.infsof.2014.02.001 (**[check]** no abstract read); Witell, L., Löfgren, M. and Dahlgaard, J.J. (2013) 'Theory of attractive quality and the Kano methodology – the past, the present, and the future', *Total Quality Management & Business Excellence*, 24(11–12), pp. 1241–1252, doi:10.1080/14783363.2013.791117 (**[check]** only if you use Kano); Hove, S.E. and Anda, B. (2005) 'Experiences from conducting semi-structured interviews in empirical software engineering research', *METRICS'05*, IEEE, doi:10.1109/METRICS.2005.24 (**[check]** Crossref page field reads "23", likely an article number).

## Paragraph 5: Ethics, limitations and threats to validity

Fold ethics into paragraph 4 (interviews) and paragraph 2 or 5 (mining), whichever has room.

**Ethics of mining: must state**
- Public posts only; no contact; no login-only or private spaces; platform terms checked.
- Pseudonymise at collection (IDs R001…), strip usernames and URLs, store privately, delete after the project.
- Report paraphrases, not verbatim quotes, because quotes can be searched back to the author.
- GDPR still applies: pseudonymised data is still personal data (Recital 26); pseudonymisation is a named safeguard for research (Article 89(1)); definition in Article 4(5). **[check the article numbers against EUR-Lex before citing; legislation, not a peer-reviewed source]**

**Ethics sources**
1. Gold, N.E. and Krinke, J. (2022) 'Ethics in the mining of software repositories', *Empirical Software Engineering*, 27(1), 17. doi:10.1007/s10664-021-10057-7. (Crossref lists it in the January 2022 issue; online 2021. Cite as 2022.)
   - **[read, open access §9 "Guidelines", pp. 37–40 of 49]** Mining research is human-subjects research; without direct consent you need an argument that the use is "within the realistic expectation of those who provided it"; check site terms; anonymisation is "almost impossible" but anonymisation and pseudonymisation "should still be used to lower the risk"; "remove as much personal data as early as possible". §6 covers non-VCS data such as forums.
2. Franzke, A.S., Bechmann, A., Zimmer, M., Ess, C. and the Association of Internet Researchers (2020) *Internet Research: Ethical Guidelines 3.0*. Available at: https://aoir.org/reports/ethics3.pdf (accessed 28 November 2026). **[URL resolves; content not read; professional guideline, not peer-reviewed]** Gold & Krinke cite it as a framework.
3. Ayers, J.W., Caputi, T.L., Nebeker, C. and Dredze, M. (2018) 'Don't quote me: reverse identification of research participants in social media studies', *npj Digital Medicine*, 1, 30. doi:10.1038/s41746-018-0036-2. **[check article number]**
   - **[abstract]** 72% of sampled Twitter studies quoted a tweet; searching the quote found the author 84% of the time. The direct evidence for paraphrasing.

Optional: Proferes, N., Jones, N., Gilbert, S., Fiesler, C. and Zimmer, M. (2021) 'Studying Reddit: a systematic overview of disciplines, approaches, methods, and ethics', *Social Media + Society*, 7(2), doi:10.1177/20563051211019004 (**[abstract]** 727 papers; Reddit's algorithms and affordances limit generalisability; sensitive subreddits raise ethics issues).

**Threats to validity: structure**

Use Runeson & Höst's four aspects (construct, internal, external, reliability). Wohlin et al. (2012) use *conclusion* validity in place of reliability, which suits experiments; this study is closer to a case study, so Runeson & Höst fit the brief's list exactly.

| Aspect | Threat in this study | Mitigation to state | Source |
| --- | --- | --- | --- |
| Construct | A review or post is not a requirement; "complaint" and the in-game/post-match tag may be read differently by each coder; the LLM may learn a different meaning of a code | written codebook with examples; double coding with kappa; LLM checked against human labels per code | Runeson & Höst 2009 |
| Internal | Complaint rates may reflect a tool's quality or a bad update, not the requirement category; Riot's 2026 rule change alters what live tools can do (a history effect) | stratify by tool; fixed window ending before or split at 6 Oct 2026; interviews to explain counts | Runeson & Höst 2009 |
| External | Unhappy users over-post (negativity and self-selection); feedback givers differ by channel; Reddit's ranking shapes what is visible; results tied to one or two games and to tools that exist now | several platforms; report per platform; say results are about these games; do not generalise rates, only categories | Hu et al. 2009; Tizard et al. 2020; Proferes et al. 2021 |
| Reliability | Coder drift over time; LLM non-determinism and model updates (drift) make reruns differ | recode a sample at the end; temperature 0, fixed seed, three runs, pinned local model; publish codebook and prompt | Ouyang et al. 2025; Mallya et al. 2026 |

**Validity sources**
1. Runeson, P. and Höst, M. (2009) 'Guidelines for conducting and reporting case study research in software engineering', *Empirical Software Engineering*, 14(2), pp. 131–164. doi:10.1007/s10664-008-9102-8.
   - Defines construct validity, internal validity, external validity and reliability for SE case studies. **[check: section and page; full text not opened. I believe it sits in the analysis section, but confirm]**
2. Hu, N., Zhang, J. and Pavlou, P.A. (2009) 'Overcoming the J-shaped distribution of product reviews', *Communications of the ACM*, 52(10), pp. 144–147. doi:10.1145/1562764.1562800.
   - **[abstract]** Ratings are J-shaped (mostly 5 stars, some 1 star, few in between) because of reporting bias; the average rating is a poor proxy for quality. Supports "reviews over-represent extreme (including unhappy) users". It is about product reviews, not software.
3. Ouyang, S., Zhang, J.M., Harman, M. and Wang, M. (2025) 'An empirical study of the non-determinism of ChatGPT in code generation', *ACM Transactions on Software Engineering and Methodology*, 34(2) **[check issue]**, pp. 1–28. doi:10.1145/3697010.
   - **[abstract]** High non-determinism under default settings; "setting the temperature to 0 does not guarantee determinism". Code generation, not classification: use it for the general reliability point only.

Also: Wohlin, C., Runeson, P., Höst, M., Ohlsson, M.C., Regnell, B. and Wesslén, A. (2012) *Experimentation in Software Engineering*. Berlin: Springer. doi:10.1007/978-3-642-29044-2. **[check chapter; book]** Only if a marker expects it.

## Three decisions you must make

1. **Scope and window:** which 2–3 games and 5–6 tools, and the exact date window, including whether to end before Riot's 6 Oct 2026 change or split at it. This also fixes how game-specific the findings are.
2. **Reliability rule and LLM role:** the agreement threshold (κ ≥ 0.61 or α ≥ 0.800), the size of the double-coded set, and what the LLM is allowed to do: code everything with a human check, code only the categories where it reaches human-level agreement, or serve only as a cross-check. This is the most attackable part of the plan.
3. **Interview sample and ranking:** 8–10 or about 12, the player/coach split, and AHP pairwise versus 100-point voting (versus Kano). Decide whether interviewees rank in-game and post-match separately, since that comparison is the main RQ.

## Source-count notes

**Books and grey literature (do not count toward the 8 journal or conference minimum):**
- Easterbrook et al. 2008: book chapter in an edited Springer book. Peer-reviewed in the sense of an edited volume, but it is a chapter, not an article. Count it as a book.
- Creswell & Plano Clark 2018, Wohlin et al. 2012: books.
- Franzke et al. 2020 (AoIR): professional guideline. GDPR: legislation.
- Mallya et al. 2026 is in LNCS but is a peer-reviewed REFSQ *conference paper* (Crossref types it "book-chapter" because LNCS is a book series). It counts as a conference paper; say so if asked.

Everything else above is a journal article or a peer-reviewed conference paper. Field Methods, Social Science & Medicine, Biometrics, HCR, Qualitative Health Research, npj Digital Medicine, PNAS and CACM are journals outside SE; they count as articles, but keep the SE ones in the majority.

**Per-researcher limit (≤3) already tight:**
- **Maalej** (2 already): do not add Maalej et al. 2016, Guzman & Maalej 2014 or any other Maalej paper.
- **Dąbrowski** (2 already: Dąbrowski et al. 2022 and Mallya et al. 2026): one slot left. Do not add Dąbrowski et al. 2022b (RE reference architecture) unless you drop something.
- **Ferrari:** Mallya 2026 is one; Alhoshan, Ferrari & Zhao 2023 (IST, doi:10.1016/j.infsof.2023.107202, zero-shot requirements classification) would be two. Fine, but no more.
- **Seyff:** Iqbal et al. 2021 is one; Guzman, Alkadhi & Seyff 2016 (doi:10.1109/RE.2016.67) would be two.
- **Blincoe / Tizard:** Tizard 2019 and Tizard 2020 = 2 each. Adding the 2021 journal extension makes 3. Pick two of the three.
- **Krippendorff:** 2004 plus Hayes & Krippendorff 2007 = 2.
- **Runeson and Höst:** Runeson & Höst 2009 plus Wohlin et al. 2012 = 2 each. **Wohlin and Regnell:** Karlsson et al. 1998 plus Wohlin et al. 2012 = 2 each.
- **Harman:** Ouyang et al. 2025 plus Martin et al. 2015 = 2; the TSE app-store survey (Martin et al. 2017) would be 3.

**Per-institution limit (≤3):**
- **UCL** is the cluster to watch: Dąbrowski et al. 2022 (UCL and FBK), Gold & Krinke 2022 (UCL), Martin et al. 2015 (UCL), Ouyang et al. 2025 (King's/UCL per OpenAlex). Using all four breaks the limit. Keep Gold & Krinke; choose at most one of Martin 2015 and Ouyang 2025.
- **University of Limerick / Lero:** Mallya et al. 2026. One paper, but it is your own university; harmless, just be aware.
- **Lund:** Runeson & Höst 2009, Wohlin et al. 2012, Karlsson et al. 1998 (Regnell at Lund) = 3 if all used. Drop Wohlin 2012.
- **Auckland:** Tizard papers = 2 (or 3 with the 2021 extension).

**Suggested minimal set for 450 words (about 9 new sources):** Easterbrook et al. 2008; Iqbal et al. 2021; Tizard et al. 2020; Mallya et al. 2026 (already listed); Ahmed et al. 2025; Krippendorff 2004 or Landis & Koch 1977; Hennink & Kaiser 2022; Karlsson et al. 1998; Gold & Krinke 2022; Runeson & Höst 2009; Hu et al. 2009. Add Ayers et al. 2018 if you defend paraphrasing.
