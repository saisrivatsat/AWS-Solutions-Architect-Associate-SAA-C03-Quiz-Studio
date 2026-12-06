# AWS Solutions Architect Associate | Quiz Studio

Independent practice simulator for SAA-C03, maintained by Sai Srivatsa Thangallapelly. Original educational questions only; no official or recalled exam content, third-party question dumps, or source PDFs.

## Experience

Enter a candidate name, start a randomized 65-question exam, complete it within 140 minutes, flag questions, review incomplete responses, submit, and review your score and explanations. Each new exam draws from a larger bank rather than using predefined sets.

The standard AWS exam duration is 130 minutes; this simulator uses an optional extended practice duration of 140 minutes. Scores are raw practice percentages, not AWS scaled scores.

## Run

Open index.html locally or serve the repository with `python3 -m http.server 8000`. To publish, enable GitHub Pages from main / (root). Deployment is not enabled by this commit.

Candidate name and progress stay in browser storage. This public static implementation includes only original practice material; it cannot hide its bundled questions or answer keys from browser inspection. No uploaded exam material is included. A private authorized bank would require an authenticated backend.

[Official AWS exam guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html)

## Current bank

100 independently authored questions across the four domains. Each exam samples 20 security, 17 resilience, 15 performance and 13 cost questions without replacement, then shuffles question and option order. The immediately previous membership is excluded in the same browser. Different users can still coincidentally receive overlapping selections; no cross-user tracking is performed.
