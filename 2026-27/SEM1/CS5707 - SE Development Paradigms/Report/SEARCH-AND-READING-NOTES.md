# Search and reading notes, 26 November 2026

Research assistance by Codex. This log records searches Codex ran and passages Codex checked. The student can add separate dated entries for their own searches and reading.

## Search log

| Tool | Exact query | Decision |
| --- | --- | --- |
| Crossref, bibliographic search | `Dirk Riehle single vendor commercial open source business model` | Requested one result, then five. First hit was the erratum. Second was the original article, DOI 10.1007/s10257-010-0149-x. Retained the article for its account of licence revenue. The correction is part of the same publication history. |
| Web search | `Dirk Riehle The Single Vendor Commercial Open Source Business Model MySQL full text 2012` | Selected the author-hosted journal manuscript. Excluded the earlier 2009 chapter from this extraction. |
| Web search | `Watson Boudreau York Greiner Wynn The business of open source full text corporate distribution 2008` | Located an institutional publication record. Full-text reading pending. |
| Web search | `Han Zhao Xia Wang Are cloud providers exploiting open-source Redis license change full text` | Located the publisher’s abstract. Full article access returned HTTP 403. Retained as a reading lead for hosting. |
| Web search | `MySQL Open Source Database in 2004 Stanford OEM license MySQL customers embedded` | Located the Stanford case cited by Riehle. Its catalogue page confirms the historical case. The full case was not inspected. |

Backward citation check from Riehle: reference 38 is Watson et al. (2008), already a seed paper. Reference 39 is the 2004 Stanford case. This search session did not include a forward citation search.

## MySQL reading note

Source: Riehle, D. (2012) ‘The single-vendor commercial open source business model’, *Information Systems and e-Business Management*, 10(1), pp. 5–17. [Journal record](https://doi.org/10.1007/s10257-010-0149-x) · [Author’s manuscript](https://dirkriehle.com/wp-content/uploads/2010/11/svcos-isebm-v05-final-final.pdf)

| Question | Evidence and location |
| --- | --- |
| Which model and case? | Code rights, dual licensing. Section 2 identifies MySQL as an example of licence sales. |
| Who could pay whom, and for what? | A company distributing its own product with an embedded database could pay the database vendor for commercial redistribution terms. Section 4.1 gives embedding as a buyer motive across firms. It does not identify a particular MySQL customer or transaction. |
| How does support differ? | Section 4.1 treats technical help and access to fixes as a separate purchase. The licence addresses what the buyer may distribute. Support addresses what happens when the software needs attention. |
| What follows for contributors? | Section 3.2 contrasts Olson’s account of copyright assignment with Augustin’s view that permission to relicense suffices. These accounts identify a condition on accepting outside code. The passage supplies no estimate of contributors lost. |
| When was the evidence collected? | The article synthesises practitioner accounts. Its references include a 2004 MySQL case (39) and a 2008 Mickos interview (26). These dates identify individual sources. Use 2012 for the article’s publication period in the coverage figure. |

Other reading leads: [Watson publication record](https://augusta.elsevierpure.com/p/en/research-outputs/the-business-of-open-source), [Han publisher record](https://doi.org/10.1016/j.infsof.2025.107951), [Stanford case](https://www.gsb.stanford.edu/faculty-research/case-studies/mysql-open-source-database-2004).

## Topic searches on 28 November 2026

Codex ran Crossref bibliographic searches and screened the first ten titles per query for a directly relevant case. Counts below are records screened and papers shortlisted for reading. The search did not establish how many studies exist on each topic.

| Exact query | Screened | Shortlisted | Decision |
| --- | ---: | ---: | --- |
| `open source cloud providers Redis license change` | 10 | 1 | [Han et al., Redis licence change](https://doi.org/10.1016/j.infsof.2025.107951), first result, already on the candidate list. Directly examines a cloud-hosting dispute. |
| `open source donations funding software projects` | 10 | 1 | [Study of donations and expenses on Open Collective](https://doi.org/10.1007/s10664-021-10060-y), first result. Direct evidence about how projects spend donations. |
| `open source platform strategies proprietary complements` | 10 | 0 | No title selected as a case of a firm earning from a complementary product. |
| `open source platform strategies Apple IBM Sun` | 10 | 0 | No additional case selected. West (2003) was already in the AI-assisted report bibliography before this search. |

Citation check: Lerner and Tirole (2002), printed p. 225, footnote 33 (PDF page 29), identifies Red Hat’s support business and VA Linux’s complementary hardware.

## Additional assistant-run topic searches, 28 November 2026

Google Scholar via Playwright: submitted `"open source" software business models support services`. Scholar returned HTTP 403 with an automated-query notice. No titles were visible or screened. The remaining queries were run in Crossref, not Scholar. No personal search by the student is recorded here.

| Crossref bibliographic query | Titles screened | Shortlisted for reading | Use or limitation |
| --- | ---: | ---: | --- |
| `open source software business models support services` | 10 | 1 | [Seppänen and Helander (2014)](https://doi.org/10.4018/ijossp.2014040102), result 10. A business-model framework. Check the paper for evidence of who buys services before using it for a case. The verified Red Hat support example is in Lerner and Tirole (2002), p. 225, footnote 33. |
| `open source dual licensing open core business model` | 10 | 0 | The directly relevant hits included working papers. The existing peer-reviewed Riehle (2012), §4.1, distinguishes alternative licence terms from paid additional features. A follow-up Crossref title query, `open core business model open source`, yielded no further selection from the first five titles. |
| `open source software foundations governance funding` | 10 | 1 | [Governance of Open Source Software Foundations: Who Holds the Power?](https://doi.org/10.22215/timreview/636), result 2. Check how governance rights are allocated and seek separate evidence for any claim about payments. |
| `open source commercial involvement community contributors inflow retention` | 10 | 1 | [Zhou et al. (2016)](https://doi.org/10.1145/2876443), result 9, already on the candidate list. Use the authors’ definitions of newcomer entry and retention when comparing community outcomes. |

These counts refer to reading leads selected from the displayed titles, not articles added to the final review.

## Google Scholar searches via SerpApi, 28 November 2026

Codex ran these searches after the user authenticated the CLI. One page of ten results per query was screened using titles and snippets. The selections below are leads for full-text reading. Counts refer to these four pages only.

| Exact query | Screened | Shortlisted |
| --- | ---: | ---: |
| `"open source" software support services business models` | 10 | 1 |
| `"open source" "dual licensing" "open core"` | 10 | 1 |
| `"open source" software foundations funding governance` | 10 | 1 |
| `"open source" commercial involvement contributor retention` | 10 | 2 |

- Result 5 for `"open source" software support services business models`: [The adoption of open source software in business models: a Red Hat and IBM case study](https://dl.acm.org/doi/abs/10.1145/1632149.1632165). Named cases for the services row. Inspect who paid Red Hat and what the purchase covered.

- Result 2 for `"open source" "dual licensing" "open core"`: [The business of open source software: a primer](https://timreview.ca/article/756). Compare selling different licence terms with selling additional features.

- Result 7 for `"open source" software foundations funding governance`: [Networks of innovation: tracing the structures of flows among not-for-profit open source software foundations, philanthropies and intermediaries, 2004–06](https://bristoluniversitypressdigital.com/view/journals/vsr/5/1/article-p47.xml). Tracks flows among nonprofits and grant-makers during a stated evidence period.

- Result 1 for `"open source" commercial involvement contributor retention`: [Inflow and retention in oss communities with commercial involvement: A case study of three hybrid projects](https://dl.acm.org/doi/abs/10.1145/2876443). Already on the candidate list. Check how the study measured contributor entry and retention.

- Result 5 for `"open source" commercial involvement contributor retention`: [Developers' Views on Commercial Involvement in OSS: A Survey From Three Projects](https://ieeexplore.ieee.org/abstract/document/10993314/). Compare survey responses about company involvement with the participation measures in Zhou et al.


## Harvard entries for shortlisted reading

McInerney, P.-B. and Andersen, K. (2014) ‘Networks of innovation: tracing the structures of flows among not-for-profit open source software foundations, philanthropies and intermediaries, 2004–06’, Voluntary Sector Review, 5(1), pp. 47–73. doi:10.1332/204080514X13915102247894.

Munga, N., Fogwill, T. and Williams, Q. (2009) ‘The adoption of open source software in business models: a Red Hat and IBM case study’, Proceedings of the 2009 Annual Research Conference of the South African Institute of Computer Scientists and Information Technologists, pp. 112–121. doi:10.1145/1632149.1632165.

Qin, M., Zhang, Y., Zhou, M., Wang, Z., Li, H. and Liu, H. (2025) ‘Developers’ views on commercial involvement in OSS: a survey from three projects’, IEEE Transactions on Software Engineering, 51(6), pp. 1818–1837. doi:10.1109/TSE.2025.3568056.

Widenius, M. and Nyman, L. (2014) ‘The business of open source software: a primer’, Technology Innovation Management Review, 4(1), pp. 4–11. doi:10.22215/timreview/756.

Zhou, M., Mockus, A., Ma, X., Zhang, L. and Mei, H. (2016) ‘Inflow and retention in OSS communities with commercial involvement: a case study of three hybrid projects’, ACM Transactions on Software Engineering and Methodology, 25(2), article 13, pp. 1–29. doi:10.1145/2876443.

Source check by Codex: Munga, Fogwill and Williams (2009), Red Hat case, “The Revenue Logic”, identifies enterprise customers as subscribers and describes annual or multi-year payments for support and updates. The unit of evidence is a customer category. [Institutional PDF](https://researchspace.csir.co.za/server/api/core/bitstreams/9c33c019-f791-46a6-ac02-0ff3e92eeeeb/content).
