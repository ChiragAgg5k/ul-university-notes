# Theme B reading notes: requirements engineering for AI systems

These are reading notes, not essay prose. The essay section is "Theme B: Requirements engineering for AI systems" (~400 words) in "Real-Time or Post-Match? A Critical Review of Requirements Engineering for AI-Driven Esports Coaching Tools".

**How these notes were made (2026-11-28).**

- Every DOI below was resolved at `https://api.crossref.org/works/<doi>`. Titles, venues, volumes, pages and author lists come from that metadata.
- I read all six papers in full, from these open copies:
  - Ahmad et al.: arXiv 2212.10693v1, a 45-page preprint.
  - Vogelsang and Borg: arXiv 1908.04674v1, 8 pages.
  - Amershi et al.: the Microsoft Research camera-ready PDF, 13 pages. Crossref gives the ACM pages as 1–13, so its page numbers should match the published version.
  - Habiba et al.: arXiv 2409.07192v1.
  - Habibullah et al.: the Chalmers repository copy of the published version.
  - Chazette and Schneider: the Leibniz Universität Hannover repository copy of the published version.
- **Page numbers.** For the Ahmad, Vogelsang and Borg, and Habiba preprints, page numbers are *preprint* pages. I could not open the publisher versions (ScienceDirect, IEEE Xplore and Springer blocked automated access), so I could not map them to published pages. Cite the section number, or check the published PDF, before giving a page in the essay. For Habibullah and Chazette, page numbers are the journal's own.
- **Figures.** Counts from Ahmad et al.'s figures (Figs 7–13) come from my reading of the rendered chart labels in the preprint.
- **Quotes.** Every quote is verbatim from the copy named above. The PDFs drop the "fi" ligature (for example "fltered"). The quotes below restore the normal spelling.

---

## 1. Ahmad, Abdelrazek, Arora, Bano and Grundy (2023): RE4AI systematic mapping study

*Full text read: arXiv 2212.10693v1 (preprint "submitted to Elsevier", 20 Dec 2022). Page numbers are "Page X of 45" in that preprint. Crossref confirms the published version as Information and Software Technology 158, article 107176, June 2023.*

**Aim.** To map current approaches to specifying requirements for AI systems. The study has four research questions:

- RQ1: frameworks, notations, modelling languages and tools.
- RQ2: evaluation methods.
- RQ3: application domains and AI areas.
- RQ4: limitations and challenges.

Sources: §1, p. 2.

**Method.**

- A systematic mapping study following Kitchenham (systematic literature reviews) and Petersen (mapping studies), searching six databases. It extends the authors' RE'21 paper, which had 27 studies, with 16 more (p. 2).
- Search periods: 2010 to mid-2020, then mid-2020 to mid-2021 (§3, p. 6). The time frame was "between 2010 and mid-2021" (§5, p. 29).
- Selection funnel (§3.2, pp. 8–9): 2,787 hits, then 87 after title and abstract screening, then 18 more from snowballing, giving 105 read in full. That left 44 primary studies; one duplicate removal gave **43 primary studies**.
- Of the 43, **30 are empirical and 13 non-empirical**. No paper was dropped on quality grounds "due to the already limited number of studies on the topic" (§3.3, p. 9).
- **Who was studied:** published papers, not people. This is secondary evidence. The people inside the primary studies are mostly builders and domain experts (see below).

**RE activities and stages.**

- The paper names the RE phases as elicitation, analysis, specification and documentation, validation, and management (§2.1, p. 4). It does *not* classify the 43 studies by phase.
- It classifies them by requirements "focus" instead (Fig. 10, p. 24). Counts are empirical + non-empirical:

| Focus | Count |
| --- | --- |
| Data requirements | 6 (5 + 1) |
| Explainability | 4 (3 + 1) |
| Non-functional requirements | 4 (3 + 1) |
| Specifying requirements | 4 (3 + 1) |
| Ethics | 2 (both non-empirical) |
| Requirement definition | 1 |
| Trust | 1 (non-empirical) |

**Domains of the primary studies** (Fig. 9, p. 23; counts are empirical + non-empirical; they sum to 43):

| Domain | Count |
| --- | --- |
| General (no domain) | 15 (6 + 9) |
| Autonomous systems | 13 (10 + 3) |
| Medical / assistive aid | 8 (7 + 1) |
| Energy / wastewater | 3 |
| Banking / finance | 2 |
| Manufacturing | 1 |
| Logistics | 1 |

**AI areas** (Fig. 11, p. 24): machine learning 11, general AI 7, computer vision 4, deep learning 2, NLP/chatbots 1.

**Evaluation methods** (Fig. 7, p. 19): case study 14, experiment 8, survey 8, idea only 13.

**Data collection** (Fig. 8, p. 20): interviews 12, databases 8, existing literature 6, questionnaires 5, workshops 3, meetings 3, existing specifications 3, focus groups 2, websites 2, observations 1, software simulator 1.

**Frameworks, notations and tools** (§4.1, pp. 14–19).

- **3 frameworks:** Holistic DevOps (Bosch et al.), Ethics-Aware SE (Aydemir and Dalpiaz), and GR4ML (Nalchigar et al.).
- **Modelling languages:** 21 studies used a modelling language or notation (p. 16). Table 7 lists:
  - UML / SysML / use cases: 8
  - domain-specific modelling: 6
  - GORE: 5
  - Signal Temporal Logic: 1
  - Traffic Sequence Charts: 1
  - causal diagrams: 1
- **2 tools:** jUCMNav and a Sirius-based toolset (p. 19).

**Who took part in the empirical primary studies** (Tables 10 and 12, pp. 21–23). Where named, participants are builders or domain experts:

- 4 data scientists (Vogelsang and Borg)
- 10 ML specialists
- 12 aerospace engineers
- 3 fraud experts at a bank
- 12 care workers
- paediatricians, in the ADHD case
- the authors' own industrial partners, in workshops and meetings

One mobile mental-health study interviewed 37 people and surveyed 20 (Table 10, p. 21). The table does not say whether these were end users.

**Games, sports or real-time interactive feedback.**

- No domain category for games, sports or entertainment (Fig. 9).
- The nearest study is [82], Fenn et al. It covers non-functional requirements (portability, extensibility, modifiability) for "a robots vision system for a RoboCup competition" (Table 10, p. 21). That is robot football: an engineering artefact, not feedback to a human player.
- "Real-time" appears only for autonomous-driving work:
  - Signal Temporal Logic "enables real-time reasoning" (p. 17).
  - A goal model was tested in a traffic simulation that "could be effective in the assessment of real-time traffic situations" (Table 11, p. 22).
- The paper found only **2 studies** on human-centred aspects (§6.7, p. 36). [99] is a social robot for elderly people. [92] covers "context-specific human-centered explanations for AI-generated feedback provided to the end users" (ADHD / clinical).
- Nothing addresses *when* feedback reaches a user during an activity. (This last point is my inference from reading every table and section.)

**Key findings.**

1. Research is concentrated in safety-critical domains and data concerns. Most empirical work is on autonomous vehicles and data requirements, and ethics, trust and explainability "need further research" (Abstract, p. 1; Figs 9–10).
2. Challenge counts (Fig. 13, p. 25; §4.4, pp. 25–29):

   | Challenge | Studies |
   | --- | --- |
   | Issues with data requirements | 6 |
   | Calculating the trade-off | 5 |
   | Emergence of new requirements and techniques | 4 |
   | Responsibilities of the requirements engineer | 4 |
   | Requirements for explainable AI | 3 |
   | NFRs | 3 |
   | ML process vs traditional RE | 2 |
   | Defining requirements | 2 |
   | Overconfidence in AI | 1 |

3. The field is young and immature:
   - 90% of studies were published 2017–2021, and 74% in the last three years (pp. 12–13).
   - Only 8 were in journals (p. 13).
   - 9 of the 30 empirical studies did not report negative results or validity issues (§5, p. 29).
4. Explainability can conflict with security, cost and precision, and an explainable system may be more expensive to build (§4.4.3, p. 28). This trade-off framing is central for real-time systems, where a live explanation competes with attention and latency.
5. Ahmad et al. recommend using industry human-centred AI guidelines: Google PAIR, Apple, and Microsoft's guidelines, which means **Amershi et al. 2019**. They note that the HAX toolkit "is limited to the design phase" (§6.7, p. 36). This is a direct link from RE4AI to Amershi.

**Stated limitations** (§5, pp. 29–30):

- A time frame of 2010 to mid-2021.
- Possible selection and publication bias.
- The first author did the coding alone, with meetings to limit bias.
- arXiv-only papers excluded.
- Low-quality papers kept.

**Limitations a critical reader would raise.**

- **Whose evidence?** The primary studies draw on builders and domain experts (data scientists, ML specialists, engineers, care workers, fraud experts). The paper reports no study eliciting requirements from end users of a consumer AI product.
- **Domains.** Safety-critical and enterprise only. There is no consumer, leisure, game or sport domain. RoboCup is the only sport-adjacent entry, and it is about robot engineering.
- **Timing.** No RE activity, focus category or challenge covers the timing of AI output relative to a user's task. "Real-time" appears only as a property of autonomous-vehicle specifications.
- **Currency.** Coverage stops in mid-2021, before the LLM wave. Habiba et al. (2024) is the update.
- **A citation to check.** Ahmad et al. say Amershi et al. "demonstrated that most violations … were linked to explainability" (p. 35). Amershi et al. actually say G11 had "one of the highest number of violations" (p. 9). Ahmad's wording is a slight overstatement.

**Quotes.**

- > "most of the empirical studies on RE4AI focused on autonomous, self-driving vehicles and managing data requirements" (Abstract, preprint p. 1)
- > "Our mapping study found limited empirical work on explainability and none for ethics and trust." (§6.6, preprint p. 35)
- > "most RE4AI studies lacked human-centered aspects when specifying requirements" (§6.7, preprint p. 36)

---

## 2. Vogelsang and Borg (2019): RE for ML, perspectives from data scientists

*Full text read: arXiv 1908.04674v1 (13 Aug 2019), 8 pages. Page numbers are arXiv pages. Crossref gives the published version as REW 2019, pp. 245–251. I could not check the mapping to published pages, so cite by section.*

**Aim.** To begin defining what is unique about RE for ML-based systems. The study has three research questions (§III, p. 2):

- RQ1: how data scientists elicit, document and analyse requirements.
- RQ2: what processes they follow.
- RQ3: what requirements-related challenges they face.

**Method.**

- A qualitative study using semi-structured interviews, with the guide on figshare (§III-A, p. 2).
- **4 data scientists, about 1 hour each**, all interviewed by the first author (§III-B, p. 3):

| Participant | Sector | Background |
| --- | --- | --- |
| P1 | Research | 3–4 years; data integration and profiling |
| P2 | Research | 3–4 years; data engineering |
| P3 | Industry | 20+ years; mobility, "user experience in cars" |
| P4 | Industry | 4 years; finance, creditworthiness and loan loss |

- Thematic coding, with each author cross-validating the other's codes (§III-C, p. 3).
- Quotes were translated into English and "edited for readability".
- **Data period:** not stated. The preprint is dated August 2019.
- **Who was studied:** builders only. Participants were chosen because ML systems "are driven by people who are experts in the technology" (§III-B, p. 3). No customers, requirements engineers or end users took part.

**Themes** (§IV, pp. 3–5). There are five requirement types, listed again in Table I (p. 6):

1. **Quantitative targets, which the authors treat as functional requirements.** These are performance measures such as accuracy, precision, recall and lift. P3 says: "I consider predictive power as functional requirement" (§IV-A, p. 3). P3 also says customers do not understand the measures (p. 3).
2. **Explainability.** This covers explaining the model and explaining single predictions. P4 says customers favour constrained, explainable models even at a cost in predictive power (§IV-B, p. 4).
3. **Freedom from discrimination.** This is a new quality requirement, not in ISO/IEC 25010 (§IV-C, p. 4).
4. **Legal and regulatory requirements.** "All interviewees brought up challenges regarding ethics and legal aspects", for example GDPR consent and removing a person from training data (§IV-D, p. 4).
5. **Data requirements.** These cover quantity, measured by diversity rather than count; quality (completeness, consistency, correctness); and provenance (§IV-E, pp. 4–5).

**RE process implications** (§V and Table I, pp. 5–6).

| Activity | Implications |
| --- | --- |
| Elicitation | Identify additional data sources; treat data scientists and legal experts as key stakeholders; identify "protected" characteristics |
| Analysis | Discuss performance measures and data preparation |
| Specification | Quantitative targets, data requirements, explainability, discrimination, legal constraints |
| Verification and validation | Analyse operational data, look for bias, retrain, detect data anomalies |

Validation becomes continuous "during system operation" (p. 6).

**Key findings.**

1. Data scientists, not requirements engineers, currently make the key requirements decisions: fitness functions, data selection and quality assurance (§I, p. 1; §VI, p. 6).
2. Explainability requirements should be elicited "from a user's point of view", but the ML community has "no focus on specifying which situations demand an explanation" (§IV-B, p. 4). This is relevant to *when* feedback is explained.
3. Runtime performance "can only be assessed during operations". Performance on training data is the *expected* performance; performance in operation is the *desired* performance (§V-C, p. 6).
4. Future work proposes adding requirements engineers and engineers of safety-critical cyber-physical systems (§VI, p. 6). End users are not mentioned.

**Stated limitations** (§III-D, p. 3). The authors discuss Maxwell's validity threats (descriptive, interpretation, researcher bias, theory, reactivity) and present the study as "a first step" and "ongoing".

**Limitations a critical reader would raise.**

- **n = 4**, all builders. Two are researchers, not industry practitioners. Ahmad et al. (2023) and Habibullah et al. (2023) both re-cite this paper as evidence, so a very small sample carries a lot of weight in the field.
- The interview guide covered RE best practices, not users' experiences, so user-side needs could not emerge.
- **Domains:** mobility, finance, data integration. Nothing on interactive or leisure systems.
- **Timing and real time:** not addressed. The only time dimension is retraining frequency and runtime monitoring. These are about how the model changes over time, not when feedback reaches a user.
- **Context:** a workshop paper, not peer-reviewed as a full paper. Quotes are translated and edited.
- Habibullah et al. (2023, p. 312) note that "Vogelsang and Borg focus on data scientists, while only 20% of our interviewees and none of our survey respondents identified as data scientists". Builder samples differ even between RE4AI studies.

**Quotes.**

- > "we interviewed four data scientists to understand how ML experts approach elicitation, specification, and assurance of requirements and expectations" (Abstract, arXiv p. 1)
- > "A requirements engineer should elicit explainability requirements from a user's point of view." (§IV-B, arXiv p. 4)
- > P3: "The customers don't understand the performance measures." (§IV-A, arXiv p. 3)

---

## 3. Amershi et al. (2019): Guidelines for human-AI interaction

*Full text read: Microsoft Research camera-ready PDF, 13 pages. Crossref gives CHI '19, pp. 1–13, so page numbers should match the ACM version.*

**Aim.** To codify more than 20 years of AI design guidance into a small set of "generally applicable" human-AI interaction guidelines, and to validate them (§1, pp. 1–2).

**Method: a four-phase validation** (§§3–6, pp. 4–11).

| Phase | What happened | People | Products |
| --- | --- | --- | --- |
| 1. Consolidation | 168 candidate guidelines became 35 concepts and then 20 guidelines, by affinity diagramming. Concepts were removed if too vague (e.g. "build trust"), too scenario-specific, or not AI-specific (p. 4) | 3 team members | n/a |
| 2. Modified heuristic evaluation | 20 guidelines reduced to 18 (pp. 4–5) | 11 team members, about 1 hour each | 13 products or features |
| 3. User study, run as a heuristic evaluation | Guidelines tested against products (pp. 5–9) | **49 HCI practitioners** | **20 products in 10 categories** |
| 4. Expert evaluation | Experts compared rewordings of 9 guidelines (pp. 9–11) | 11 UX/HCI experts from the same company | n/a |

Detail on Phase 3:

- **Participants.** 29 female, 18 male, 2 preferred not to say (p. 6). By role: 19 researchers, 12 designers, 11 HCI/design interns, and 7 engineers, PMs or vendors. 39 rated themselves highly experienced in discount usability methods. They came from 4 countries on 3 continents, and 11 were external participants (p. 6).
- **Product categories** (Table 2, p. 6): e-commerce, navigation, music recommenders, activity trackers, autocomplete, social networks, email, voice assistants, photo organisers, web search. Two products per category; two of the 20 were from Microsoft.
- **Products chosen from top-10 lists after filtering out games.** Products that were "offensive, game related, or did not currently use AI" were removed (p. 6). Games were deliberately excluded.
- **Results.** Participants found 785 examples: 313 applications, 277 violations, 89 neutrals and 106 "does not apply" (p. 7). Every guideline was found at least once in every category (p. 7).
- **Validation answers two questions:** relevance (can examples be found?) and clarity (can practitioners tell guidelines apart?). It does **not** test whether following a guideline improves outcomes for end users.

Across all phases: "11 researchers" plus "an additional 60 designers and usability practitioners", meaning 49 + 11 (§7, p. 11). **8 of the 18** guidelines map to Horvitz's (1999) mixed-initiative principles (p. 4).

**All 18 guidelines** (Table 1, p. 3), grouped by when they apply. The final column marks the essay-relevant categories:

- **TIMING**: when the AI acts.
- **DISMISS**: letting the user ignore or dismiss AI output.
- **CORRECT**: letting the user fix AI errors.
- **CONTROL**: invocation, granular feedback and global controls.

| # | Phase | Guideline | Essay relevance |
| --- | --- | --- | --- |
| G1 | Initially | Make clear what the system can do | |
| G2 | Initially | Make clear how well the system can do what it can do | (trust/expectations) |
| G3 | During interaction | **Time services based on context.** "Time when to act or interrupt based on the user's current task and environment." | **TIMING (core)** |
| G4 | During interaction | Show contextually relevant information | TIMING-adjacent (what to show *now*). Participants confused G3 and G4 4 times (p. 9) |
| G5 | During interaction | Match relevant social norms | |
| G6 | During interaction | Mitigate social biases | |
| G7 | When wrong | Support efficient invocation | CONTROL (pull, i.e. on demand) |
| G8 | When wrong | **Support efficient dismissal.** "Make it easy to dismiss or ignore undesired AI system services." | **DISMISS** |
| G9 | When wrong | **Support efficient correction.** "Make it easy to edit, refine, or recover when the AI system is wrong." | **CORRECT** |
| G10 | When wrong | Scope services when in doubt | TIMING-adjacent: hold back or degrade when unsure |
| G11 | When wrong | Make clear why the system did what it did | explainability; described as explaining "after the fact" (p. 9) |
| G12 | Over time | Remember recent interactions | |
| G13 | Over time | Learn from user behavior | |
| G14 | Over time | Update and adapt cautiously ("Limit disruptive changes") | TIMING-adjacent (disruption) |
| G15 | Over time | Encourage granular feedback | CONTROL |
| G16 | Over time | Convey the consequences of user actions ("Immediately update or convey…") | TIMING-adjacent |
| G17 | Over time | Provide global controls | CONTROL |
| G18 | Over time | Notify users about changes | |

The phase grouping comes from the text on p. 4: "Initially" (G1–G2), "During interaction" (G3–G6), "When wrong" (G7–G11) and "Over time" (G12–G18). Table 1 uses the same four labels.

**Key findings.**

1. **G3 (timing) had among the highest "does not apply" ratings**, with G5 and G6 (p. 9). The reason is that most tested products were "pull" interactions, presenting services "only when explicitly requested by the user" (p. 9). The authors conclude G3 is "likely more relevant for products that take proactive actions without explicit user requests, such as sending notifications" (p. 9).
   - This is the closest the core papers come to the real-time question. **Post-match analysis is a pull interaction. Real-time in-game feedback is a push interaction.**
   - G3 was therefore barely tested in exactly the push setting where it matters.
2. **G11 (explanations) had "one of the highest number of violations"**, despite heavy research on explainability (p. 9). Participants could imagine explanations being useful but often could not get them.
3. Some guidelines were hard to judge in one session. G10 and G14 had no instances for social networks and activity trackers respectively (p. 7). A participant said: "It's a bit difficult to assess this in a single session" (p. 7). Behaviour over time, and by extension behaviour during a long activity, is weakly covered by single-session heuristic evaluation.
4. Products beyond a graphical interface had fewer applications or violations (photo organisers, activity trackers, voice assistants), or more "does not apply" (voice assistants) (p. 7). The authors say additional guidelines may be needed for such systems (§7, p. 11).
5. The guidelines exclude modelling-level principles. Examples are Horvitz's "inferring ideal action in light of costs, benefits, and uncertainties" and "be especially conservative in the beginning". The decision of *whether* to act (as opposed to how it looks) is left to future designer–modeller collaboration (§7, pp. 11–12).

**Stated limitations** (§7, pp. 11–12):

- A trade-off between generality and specialisation: "these guidelines might not adequately address all types of AI-infused systems".
- Specialised guidelines may be needed in high-risk or regulated areas.
- Guidelines were chosen because they could be observed through interface inspection.
- Fairness and ethics are only touched on.
- How designers use the guidelines "in the wild" is unknown.

**Limitations a critical reader would raise.**

- **Who validated?** Design practitioners doing heuristic evaluation, not end users using products in real tasks. Participants were mostly recruited from one large company's mailing lists. The authors argue sampling bias was mitigated (p. 6).
- **Games and real time.** Game-related products were *explicitly filtered out* (p. 6). None of the 10 categories involves a user doing a continuous, time-pressured activity with AI feedback. Navigation comes closest: a participant praised "timely route guidance" as an application of G3 (Table 1, p. 3).
- **I found no validation in games or esports in this paper.** I did not search the later literature, so validation in games or real-time domains elsewhere is *not checked*.
- **Timing is one guideline out of 18**, and the evaluation could barely assess it because of the pull-heavy sample.
- The guidelines name timing as a *design* concern. They give no method for eliciting *users'* timing requirements, which is the RE gap.

**Quotes.**

- > "We propose 18 generally applicable design guidelines for human-AI interaction." (Abstract, p. 1)
- > G3: "Time when to act or interrupt based on the user's current task and environment." (Table 1, p. 3)
- > Product selection "filtered out any that were offensive, game related, or did not currently use AI" (§5 Products, p. 6)
- > "This guideline is therefore likely more relevant for products that take proactive actions without explicit user requests" (§5 Results, p. 9)

---

## 4. Supporting papers (bibliography candidates)

### 4a. Habiba, Haug, Bogner and Wagner (2024): How mature is RE for AI-based systems?

*Full text read: arXiv 2409.07192v1 (accepted-manuscript template). Page numbers are arXiv pages. Crossref gives Requirements Engineering 29(4), pp. 567–600, CC BY.*

**Method.** A systematic mapping study combining query search with extensive snowballing. It covers **126 primary studies**, published 2010 to **July 2023** (p. 2; exclusion criterion EC2, p. 8).

**Findings.**

- **Existing RE practices by topic** (Table 2, p. 19):

| RE topic | Papers |
| --- | --- |
| Elicitation | 40 |
| Modelling | 26 |
| Process | 9 |
| Validation | 3 |
| Analysis | 3 |
| Specification | 3 |

- **Challenges:** 27 challenges in 9 categories (p. 26). Category counts (Fig. 11, p. 28):

| Challenge category | Count |
| --- | --- |
| Requirements specification | 28 |
| New RE practices | 25 |
| Explainability | 17 |
| Uncertainty | 15 |
| **Gap between ML engineer and end-user** | **14** |
| Requirements analysis | 11 |
| Human-centric requirements evaluation | 11 |
| Contextual requirements | 10 |
| Legal and ethical | 6 |

- The abstract names "requirements specification, explainability, and the gap between machine learning engineers and end-users" as the most prevalent challenges (p. 2).
- Seven research directions are proposed (p. 2).

**Relevance.**

- This is the up-to-date anchor (to 2023), and it names the **engineer–end-user gap** explicitly, which supports the "builders, not users" critique.
- It cites Vogelsang and Borg under that gap (p. 30).
- A searchable quote: existing interpretability methods "often fail to consider the end-user, typically being most comprehensible to those who develop them" (§5.1.2, arXiv p. 28; Habiba et al. summarising another study).
- **Timing and real time:** no challenge category or practice concerns the timing of AI output. A search for "real-time", "latency", "game" and "sport" found no hits in the body.

**Caution.** The venue breakdown on arXiv p. 13 has inconsistent percentages ("28 (33.3%) were at workshops, and 28 (11.8%) were in journals"). Don't cite those figures.

### 4b. Habibullah, Gay and Horkoff (2023): Non-functional requirements for ML

*Full text read: Chalmers repository copy of the published article. Journal pages 283–316 (repository PDF page n = journal page 281 + n).*

**Method.**

- Interviews with **10 practitioners** "who have experience working with ML in industry", often with mixed industry and research backgrounds (p. 288).
- An online survey open **22 Sep 2021 to 7 Apr 2022**. 42 people responded and **up to 30** responses were analysed; 15 of the 30 were from Sweden (p. 291).
- **Who:** practitioners and academics (builders), not end users.

**Findings.**

- 25 survey participants (93%) agreed NFRs matter for ML (p. 293).
- 64% agreed NFRs are defined and measured differently for ML (p. 293).
- 76% had met at least one of the listed NFR challenges (p. 300, Finding 2).
- Accuracy, reliability, integrity and security were most often ranked very important (p. 296).

**Timing.** One survey respondent wrote that NFRs "are essential for real-time systems, but it is true for both ML and non-ML software" (p. 293). This is the only real-time mention I found. Latency or response time is not treated as a distinct ML NFR from the user's side.

**Use.** Possibly as one extra citation: it is the journal-level evidence that NFR studies sample builders and that timing is not singled out.

### 4c. Chazette and Schneider (2020): Explainability as an NFR

*Full text read: Hannover repository copy of the published article. Journal pages 493–514 (PDF page n = journal page 492 + n).*

**Method.**

- An online survey of **107 end users** (Abstract, p. 493): 90 (84.11%) from Brazil and 17 (15.88%) from Germany (p. 498).
- Scenarios were about everyday apps. The main scenario was a navigation app suggesting an unusual route.

**Findings.**

- On *when* explanations should be given:
  - **66.36% (71): "only on demand"**
  - 28% (30): only when something exceptional happens
  - 3.73% (4): both
  - 1.87% (2): never

  (§4.1.3, p. 499)
- 9.04% (16) of disadvantage codes say explanations may be time-consuming, because users must "invest time to consume explanations" (p. 501).

**Stated limitations** (§5, p. 502): online sampling, only two countries, and tech-literate respondents.

**Why this matters for Theme B.** It is a **counter-example to "RE4AI never asks end users"**. It is an RE study, in the RE journal, that surveys end users and even asks about the timing of explanations.

- **Do not claim** that *no* RE4AI study asks end users.
- **Do claim:**
  - The mapping studies (Ahmad, Habiba) and the frequently cited interview work (Vogelsang and Borg) rest mainly on builders.
  - The few end-user studies are about everyday, low-stakes apps, not continuous, time-pressured activities.
  - Chazette's on-demand preference (66%) is exactly the kind of timing requirement that has not been elicited for in-activity feedback. Their scenario is everyday app use, not a match.

---

## 5. Synthesis for Theme B

**Where the papers agree.**

- **ML changes what has to be specified.** Data requirements, quantitative performance targets and new qualities (explainability, fairness, legal constraints) recur across the studies:
  - Vogelsang and Borg: §IV.
  - Ahmad et al.: data-requirement issues are the most frequent challenge (Fig. 13).
  - Habibullah et al.: 64% say NFRs differ for ML.
  - Habiba et al.: specification and explainability are the top challenges.
- **Explainability is wanted but under-delivered.** Ahmad et al. found limited empirical work. Amershi et al. found G11 among the most violated guidelines. Vogelsang and Borg note no focus on "which situations demand an explanation".
- **There is a gap between builders and users.** Vogelsang and Borg: customers don't understand the measures. Ahmad et al.: communication gaps (§6.4). Habiba et al.: the "gap between ML engineers and end-users" is a named challenge (14).

**Where they differ or pull apart.**

- **Discipline and unit of analysis.**
  - The RE papers (Ahmad, Vogelsang and Borg, Habiba, Habibullah) treat requirements as *properties of the model and data*, elicited from builders.
  - Amershi et al. (HCI) treat them as *properties of the interaction*, checked by designers inspecting interfaces.
  - Neither asks end users what they need during use. Chazette and Schneider is the exception, and it covers everyday apps only.
- **Explanation timing.**
  - Amershi's G11 frames explanation as "after the fact" (p. 9).
  - Chazette's users want explanations mainly on demand (66.36%).
  - Vogelsang and Borg say requirements engineers should specify *which situations* need explanation.
  - These are three different and untested positions on timing.
- **How each defines "validated".**
  - Amershi: relevance and clarity to practitioners (785 examples).
  - Ahmad: quality-scored but kept every paper.
  - Vogelsang and Borg: 4 interviews, coded twice.
  - The evidentiary bar differs a lot.

**How they connect.**

- Ahmad et al. explicitly point RE4AI toward Amershi et al. and other industry guidelines as the route to human-centred RE (§6.7).
- Amershi et al. leave model-level decisions about *whether and when to act* to future designer–modeller collaboration (§7).
- So each side hands the timing question to the other, and neither elicits it from users. This is the hinge for the essay's gap.

**Critical points the student could make (each tied to evidence).**

1. **The evidence base is builder-centred.**
   - Vogelsang and Borg interviewed 4 data scientists.
   - The named participants in Ahmad et al.'s empirical studies are engineers, ML specialists, fraud experts and care workers (Tables 10 and 12).
   - Habibullah et al. sampled 10 practitioners and 30 survey respondents, all practitioners or academics.
   - Habiba et al. list the engineer–end-user gap as a top challenge.
   - So what players need is inferred from builders, not elicited from players.
2. **The domains do not transfer.** Ahmad et al.'s 43 studies are dominated by autonomous systems (13) and medical/assistive (8), with no games or sport category. Amershi et al. explicitly removed "game related" products. Esports coaching is an unstudied context for both RE4AI and the guidelines.
3. **Timing is named but untested.**
   - G3 "Time services based on context" exists, but it had among the most "does not apply" ratings because the sample was pull-based (p. 9).
   - The authors themselves say it matters most for proactive, push systems.
   - Real-time in-game feedback is a push system. Post-match review is pull.
   - The one guideline that speaks to the RQ is the least evidenced.
4. **Single-session, inspection-based validation misses behaviour during an activity.** Amershi's participants struggled to assess G10 and G14 "in a single session" (p. 7). Vogelsang and Borg note that runtime performance "can only be assessed during operations" (§V-C). Neither method captures requirements that emerge *during* a live, time-pressured task.
5. *(Optional, for nuance.)* Chazette and Schneider show RE can ask end users about explanation timing: 66.36% prefer on-demand explanations. That strengthens the point that the method exists but has not been applied to real-time activities.

## 6. How Theme B leads to the gap

- RE4AI identifies the right requirement types (data, explainability, trust, NFR trade-offs). It elicits them from builders, in safety-critical or enterprise domains (Ahmad et al., Vogelsang and Borg, Habiba et al.). There is no evidence from players, or from games and sport.
- Human-AI interaction guidance does name timing (Amershi G3) and dismissal and correction (G8, G9). It was validated by designers on pull-based, non-game products, and G3 was the hardest to observe. Whether timing guidance holds for push feedback during a match is open.
- So no reviewed study asks end users what they need from AI feedback *during* an activity versus *after* it. The essay's RQ (real-time vs post-match requirements expressed by players) targets exactly the intersection the two literatures hand to each other.

---

## 7. Harvard references

All DOIs verified on Crossref, 2026-11-28.

Ahmad, K., Abdelrazek, M., Arora, C., Bano, M. and Grundy, J. (2023) 'Requirements engineering for artificial intelligence systems: A systematic mapping study', *Information and Software Technology*, 158, 107176. doi:10.1016/j.infsof.2023.107176.

Amershi, S., Weld, D., Vorvoreanu, M., Fourney, A., Nushi, B., Collisson, P., Suh, J., Iqbal, S., Bennett, P.N., Inkpen, K., Teevan, J., Kikin-Gil, R. and Horvitz, E. (2019) 'Guidelines for human-AI interaction', in *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems (CHI '19)*. New York: ACM, pp. 1–13. doi:10.1145/3290605.3300233.

Chazette, L. and Schneider, K. (2020) 'Explainability as a non-functional requirement: challenges and recommendations', *Requirements Engineering*, 25(4), pp. 493–514. doi:10.1007/s00766-020-00333-1.

Habiba, U., Haug, M., Bogner, J. and Wagner, S. (2024) 'How mature is requirements engineering for AI-based systems? A systematic mapping study on practices, challenges, and future research directions', *Requirements Engineering*, 29(4), pp. 567–600. doi:10.1007/s00766-024-00432-3.

Habibullah, K.M., Gay, G. and Horkoff, J. (2023) 'Non-functional requirements for machine learning: understanding current use and challenges among practitioners', *Requirements Engineering*, 28(2), pp. 283–316. doi:10.1007/s00766-022-00395-3.

Vogelsang, A. and Borg, M. (2019) 'Requirements engineering for machine learning: perspectives from data scientists', in *2019 IEEE 27th International Requirements Engineering Conference Workshops (REW)*. Jeju Island, Korea: IEEE, pp. 245–251. doi:10.1109/REW.2019.00050.

**Notes on the references.**

- **Habiba's name.** Crossref lists the first author as given name "Umm-e-", family name "Habiba", and the paper prints "Umm-e-Habiba". Check the format your style guide wants, e.g. "Umm-e-Habiba, …" or "Habiba, U.".
- **REW 2019 location.** "Jeju Island, Korea" is from my own knowledge of the venue, not from Crossref. Drop it if your style does not need a place.
