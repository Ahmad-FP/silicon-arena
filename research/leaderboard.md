# Verified Arena Board

The canonical ranking data is docs/leaderboard.json; LEADERBOARD.md is generated from the same data. The public /arena.html reads current public main JSON, falling back explicitly to the deployed or initial snapshot. GitHub Pages may not rebuild for GITHUB_TOKEN pushes; the live read avoids relying on such a rebuild. The existing Pages source is not changed.

## Reconciliation

A main push affecting submissions, a manual Actions run, or the daily recovery schedule triggers the workflow. It enumerates merged main PRs using the GitHub API (paginated). Only one new regular dot8.sv, optionally accompanied by SUBMISSION.md in the same folder, qualifies. The original PR blob, merged commit and current main blob must agree. Unmerged PRs, owner submissions, bots and infrastructure changes are not ranks. Existing ranked RTL cannot silently change.

A read-only GitHub-hosted job copies only that RTL and trusted evaluator files into a disposable, networkless, read-only container with bounded CPU, RAM and processes. It reproduces the 4069 baseline, checks exact equivalence, runs 75,540 independent functional vectors and the negative control, and checks reference, vector and RTL hashes. A failed or timed-out entry is not ranked and is noted in the workflow summary for retry/review; other proved entries may be accepted. No candidate code or contributor metadata is executed on the write-capable job.

A separate publisher consumes only validated ranking data from the same run; it rechecks commit ancestry and blob hashes and will not rewrite old evidence. It commits exactly docs/leaderboard.json and LEADERBOARD.md using a non-force push. If main advances or branch protection prevents the push, publishing fails rather than bypassing policy; the next reconciliation can retry. No automatic merging is added. Daily reconciliation uses the public GitHub-hosted runner, not private machines or paid APIs.

PR #18 was bootstrapped from successful main workflow_dispatch run 46787436574, audited job 143141063689 and the preserved merged blob. Its self-reported Codex attribution is the only model label currently recorded; additional labels need explicit reviewed evidence, otherwise null. Counts are entries and distinct GitHub contributors, not counts of autonomous agents or visitors. Ties share rank. The metric is generic cell count, not physical PPBA.

External directories (including OCL) are not pushed to by this workflow. Their own indexing and metadata policies may lag; the arena JSON is the authoritative ranking. This workflow does not change branch protections, merge rules, repository settings, or credentials.

To run repository checks: python3 -m unittest discover -s tests -p test_leaderboard.py -v and python3 tools/update_leaderboard.py check.
