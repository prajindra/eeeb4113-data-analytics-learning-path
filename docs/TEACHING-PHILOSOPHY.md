# EEEB4113 learning path: teaching philosophy and blended learning design

*Prajindra Sankar · December 2026*

## Summary

The EEEB4113 learning path is the online half of a blended course. Students learn the concepts and practise them online, at their own pace. Class time is then free for discussion, problem solving and the two projects.

The design rests on six commitments, each backed by research on how people learn:

1. **Mastery before moving on.** Each topic has Basic, Intermediate and Expert levels. Each level ends in a checkpoint with an 80% pass mark. Students who miss a question are routed back to the exact lesson that covers it.
2. **Adapt to what the student already knows.** A readiness check finds gaps in maths and programming and sends the student to short refreshers. Students who already know a level can test out of it.
3. **Scaffold, then fade.** Every topic moves through the same steps: worked examples, then guided practice (code to order, sort and fill in), then open coding exercises and projects. Support is withdrawn step by step.
4. **Learn by doing.** Students use about 30 simulators, real Python in the browser and auto-graded exercises, so they act on an idea within minutes of meeting it.
5. **Pictures and words together.** Every topic has infographics, and every abbreviation can be tapped for a picture and an explanation. Code explains itself line by line. This keeps the load on working memory down.
6. **Authentic engineering context.** Every dataset and example comes from energy systems: smart meters, SCADA, PV, transformers, building HVAC. Students learn the analytics in the setting where they will use it.

The path is benchmarked against data analytics modules at NUS, SUTD, NTU and UCL. The Expert level reaches their depth.

## Blended learning model

The course is planned as a **flipped, blended** course. Students first meet new material online, before class. Contact time is then spent applying it with the lecturer present. Each topic runs on the same three-step rhythm:

| Step | Where | What students do | What the lecturer does |
| --- | --- | --- | --- |
| Before class | Learning path, about 2 to 3 hours | Basic lessons, simulators, Basic checkpoint | Checks the progress reports for weak concepts and low scores |
| In class | Lecture or lab, 3 hours | Short quiz, worked problems on the weak concepts, project work in pairs on the course notebooks | Teaches only what students got wrong, coaches the projects |
| After class | Learning path and Jupyter | Intermediate and Expert lessons, coding exercises, hands-on activity | Reviews checkpoint results, gives feedback on project drafts |

The online path holds what scales: explanation, practice, instant feedback and repetition. Class time holds what needs a person: discussion, judgement, debugging alongside students, and feedback on open-ended work.

### Suggested 14-week plan

This plan is a suggestion. It assumes two weeks per topic and puts the assessments from the course outline where they fall naturally.

| Weeks | Topic | Online before class | Assessment |
| --- | --- | --- | --- |
| 1 | Readiness check and refreshers, Topic 1 | Diagnostic, Topic 1 Basic |  |
| 2 to 3 | 2 Python programming | Basic and Intermediate | Quiz 1 |
| 4 to 5 | 3 Data acquisition and preprocessing | Basic and Intermediate, cleaning lab | Project I (EDA) starts |
| 6 to 7 | 4 Exploratory data analysis | Basic and Intermediate | Midterm (week 7) |
| 8 | Mid-semester break | Expert levels of Topics 1 to 4 (optional) | Project I due |
| 9 to 10 | 5 Machine learning modelling and evaluation | Basic and Intermediate | Quiz 2, Project II (prediction) starts |
| 11 to 12 | 6 Interpretation and reporting | Basic and Intermediate |  |
| 13 | 7 BI and big data | Basic and Intermediate | Quiz 3 |
| 14 | Revision and project presentations | Expert levels, review queue | Project II due, final exam follows |

## Principles behind each feature

Every feature of the path puts a well-tested principle of learning into practice. The table pairs each principle with its evidence and the feature that applies it.

| Principle | What the research says | How the path applies it |
| --- | --- | --- |
| Blended and flipped learning | Blended courses outperform purely face-to-face ones on average (Means et al., 2013). Flipped classrooms give a small but consistent gain (van Alten et al., 2019). | The path holds explanation and practice. Class time is for applying it. |
| Mastery learning | Students who must reach a set standard before moving on learn more than those who move on regardless (Bloom, 1968; Kulik et al., 1990). | Each level ends in a checkpoint with an 80% pass mark. Scores of 60 to 80% send students back to the lessons they missed. Below 60%, they repeat the level with a refresher. |
| Formative assessment and diagnosis | Frequent low-stakes assessment, used to adjust teaching, raises achievement (Black and Wiliam, 1998). | A readiness check runs on entry, questions appear inside lessons, checkpoints feed a review queue, and the lecturer sees progress reports. |
| Adaptive pathways | Teaching that targets each learner’s gaps closes most of the distance to one-to-one tutoring (Bloom, 1984). | Refresher branches are recommended from the diagnostic. Students can test out of a level. Checkpoint retakes focus on the concepts missed last time. A Core or Full route suits different goals. |
| Scaffolding and the zone of proximal development | Learners progress fastest on tasks just beyond what they can do alone, with support that is gradually withdrawn (Vygotsky, 1978; Wood, Bruner and Ross, 1976). | Each topic runs Basic to Intermediate to Expert. A warning appears if a student skips ahead of a level they have not passed. |
| Cognitive load and worked examples | Novices learn more from studying worked examples than from solving problems unaided. The benefit fades as expertise grows (Sweller, 1988; Kalyuga et al., 2003). | Each concept opens with a worked energy example. Basic lessons use complete code, and Expert lessons ask students to write their own. |
| Parsons problems and code explanation | Putting given lines of code in order teaches as well as writing them, in less time (Ericson et al., 2017). | Code-ordering tasks, starter code with hints, and a plain-English explanation beside every line of code. |
| Active learning | Students in lectures are 1.5 times more likely to fail than students in active-learning classes (Freeman et al., 2014). | About 30 simulators, real Python in the browser, 15 auto-graded exercises, matching and sorting tasks. |
| Retrieval and spaced practice | Recalling information strengthens memory more than re-reading it (Roediger and Karpicke, 2006). Practice spread over time beats massed practice (Cepeda et al., 2006). | Questions inside every lesson, cumulative checkpoints, a review queue, and glossary flashcards. |
| Multimedia learning and dual coding | People learn better from words with pictures than from words alone, when the two are integrated (Paivio, 1986; Mayer, 2021). | Infographics, tap-to-explain abbreviation cards with icons, and diagrams placed beside the text that refers to them. |
| Feedback | Feedback that says what is right, what is wrong and what to do next is among the strongest influences on learning (Hattie and Timperley, 2007). | Instant feedback on every answer and exercise, explained. Repeated misses point to a refresher. |
| Situated and authentic learning | Knowledge learned in the setting where it will be used transfers better (Lave and Wenger, 1991). | Every dataset is an energy dataset: smart meters, SCADA, PV, transformers, buildings, outage indices. |
| Constructive alignment | Outcomes, activities and assessments should all target the same skills (Biggs, 1996). | The levels map to the course outcomes and to the projects (next section). |

## Alignment with course outcomes and assessment

The three levels climb the revised Bloom’s taxonomy (Anderson and Krathwohl, 2001). Each level prepares for a specific part of the assessment, so practice online builds directly toward graded work.

| Level | Thinking skills | What students can do at the end | Prepares for |
| --- | --- | --- | --- |
| Basic | Remember, understand | Explain the idea, read the code, pick the right plot or metric | Quizzes (15%), midterm (15%) |
| Intermediate | Apply, analyse | Clean, explore and model a real energy dataset in Python | Project I, EDA (20%); Project II, ML prediction (20%) |
| Expert | Evaluate, create | Judge evidence (confidence intervals, cost of errors), design pipelines and big data architectures | Higher-band project work, final exam (30%) |

The topic-to-outcome mapping follows the course outline. It is shown on each topic’s page:

| Topic | Course outcomes |
| --- | --- |
| 1 Conceptual introduction to data science | CO1 |
| 2 Introduction to Python programming | CO1 |
| 3 Data acquisition and preprocessing | CO1, CO2 |
| 4 Exploratory data analysis | CO2 |
| 5 Data modelling and evaluation with machine learning | CO2, CO3 |
| 6 Interpretation and reporting of findings | CO3, CO4 |
| 7 Business intelligence and big data | CO1 |

Each topic’s hands-on activity is a smaller version of a project task. The Topic 4 activity is a warm-up for Project I: EDA on building energy. The Topic 5 activity is a warm-up for Project II: predicting transformer failures. The Topic 6 activity practises the evaluation and presentation that Project II asks for.

## Running it: a guide for the lecturer

**Getting students started.** Share the link in week 1. Ask every student to fill in their name and student ID on **My progress**, then take the readiness check. Students who are new to programming should finish the recommended refreshers before Topic 2.

**Using progress data.** Students copy their report (JSON or CSV) from My progress and submit it on the LMS each week or fortnight. The report shows:

- the percentage of the route completed
- checkpoint scores and number of attempts for each level
- concept mastery
- coding exercises passed
- time spent per topic
- the abbreviations each student looked up most

Collected across the class, the reports show which concepts to reteach. A concept that many students get wrong goes first in the next class.

**Grading.** The path is meant for formative practice. A light completion mark works well, for example part of the quiz component for passing the Basic and Intermediate checkpoints by a deadline. Higher stakes would push students to copy answers.

**Current limits.**

- Progress is saved in each student’s browser. It does not follow them to another device, and clearing the browser erases it.
- Reports are copied by students, not collected automatically. A SCORM 1.2 package for the university LMS would record progress directly, and the decision on that is still open.
- Python runs inside the browser. The first run downloads about 12 MB, and each library adds more, so a reliable connection helps.
- All datasets are synthetic. They behave like real meter, PV, building, transformer and SCADA data, but they are not measurements.

## References

I compiled this list from memory and did not open the pages while writing. The DOI links should resolve, but please check them before citing in formal documents.

- Anderson, L. W. and Krathwohl, D. R. (2001). *A Taxonomy for Learning, Teaching, and Assessing.* Longman.
- Biggs, J. (1996). Enhancing teaching through constructive alignment. *Higher Education*, 32, 347–364. [doi:10.1007/BF00138871](https://doi.org/10.1007/BF00138871)
- Black, P. and Wiliam, D. (1998). Assessment and classroom learning. *Assessment in Education*, 5(1), 7–74. [doi:10.1080/0969595980050102](https://doi.org/10.1080/0969595980050102)
- Bloom, B. S. (1968). Learning for mastery. *Evaluation Comment*, 1(2).
- Bloom, B. S. (1984). The 2 sigma problem. *Educational Researcher*, 13(6), 4–16. [doi:10.3102/0013189X013006004](https://doi.org/10.3102/0013189X013006004)
- Cepeda, N. J. et al. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin*, 132(3), 354–380. [doi:10.1037/0033-2909.132.3.354](https://doi.org/10.1037/0033-2909.132.3.354)
- Ericson, B. J., Margulieux, L. E. and Rick, J. (2017). Solving Parsons problems versus fixing and writing code. *Koli Calling 2017.* [doi:10.1145/3141880.3141895](https://doi.org/10.1145/3141880.3141895)
- Freeman, S. et al. (2014). Active learning increases student performance in science, engineering, and mathematics. *PNAS*, 111(23), 8410–8415. [doi:10.1073/pnas.1319030111](https://doi.org/10.1073/pnas.1319030111)
- Hattie, J. and Timperley, H. (2007). The power of feedback. *Review of Educational Research*, 77(1), 81–112. [doi:10.3102/003465430298487](https://doi.org/10.3102/003465430298487)
- Kalyuga, S., Ayres, P., Chandler, P. and Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist*, 38(1), 23–31. [doi:10.1207/S15326985EP3801\_4](https://doi.org/10.1207/S15326985EP3801_4)
- Kulik, C. C., Kulik, J. A. and Bangert-Drowns, R. L. (1990). Effectiveness of mastery learning programs: a meta-analysis. *Review of Educational Research*, 60(2), 265–299. [doi:10.3102/00346543060002265](https://doi.org/10.3102/00346543060002265)
- Lave, J. and Wenger, E. (1991). *Situated Learning: Legitimate Peripheral Participation.* Cambridge University Press.
- Mayer, R. E. (2021). *Multimedia Learning*, 3rd edition. Cambridge University Press.
- Means, B., Toyama, Y., Murphy, R. and Baki, M. (2013). The effectiveness of online and blended learning: a meta-analysis of the empirical literature. *Teachers College Record*, 115(3).
- Paivio, A. (1986). *Mental Representations: A Dual Coding Approach.* Oxford University Press.
- Roediger, H. L. and Karpicke, J. D. (2006). Test-enhanced learning. *Psychological Science*, 17(3), 249–255. [doi:10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x)
- Sweller, J. (1988). Cognitive load during problem solving. *Cognitive Science*, 12(2), 257–285. [doi:10.1207/s15516709cog1202\_4](https://doi.org/10.1207/s15516709cog1202_4)
- van Alten, D. C. D. et al. (2019). Effects of flipping the classroom on learning outcomes and satisfaction: a meta-analysis. *Educational Research Review*, 28, 100281. [doi:10.1016/j.edurev.2019.05.003](https://doi.org/10.1016/j.edurev.2019.05.003)
- Vygotsky, L. S. (1978). *Mind in Society.* Harvard University Press.
- Wood, D., Bruner, J. S. and Ross, G. (1976). The role of tutoring in problem solving. *Journal of Child Psychology and Psychiatry*, 17(2), 89–100. [doi:10.1111/j.1469-7610.1976.tb00381.x](https://doi.org/10.1111/j.1469-7610.1976.tb00381.x)
