---
spec: submission.md/v1
problem: ../../PROBLEM.md
title: Exact eight-lane INT8 dot product using shared Booth compressors
author: zcqsaz
date: 2026-12-02
results:
  - track: inference-002
    value: 1953
    notes: "Accepted external submission; Yosys 0.33 generic cells. Exact equivalence and independent functional simulation passed in trusted main CI."
code: ./
---

# Approach

Maintainer-authored acceptance record for [PR #18](https://github.com/rtl-ai/silicon-arena/pull/18). The original RTL is by `zcqsaz`; the submitter disclosed OpenAI Codex as the tool that generated and evaluated the design. Radix-4 Booth partial products share a compressor network, followed by a 19-bit addition and sign extension to 32 bits. The submitted RTL is preserved unchanged.

# Independent verification

- Reviewed contribution head: `07c11cd9a6f6ad7edc06c3c81e8b592a83be67da`.
- Merged source: `35a9dd7dcab73e0924c7b5125057a9ee3655e605`.
- Trusted judge checkout: `59f555bb199d7119cb0ae7fba6d4f0d93efa1835`.
- [Successful trusted main CI, run 46787436574](https://github.com/rtl-ai/silicon-arena/actions/runs/46787436574).
- Native Yosys 0.33 (git sha1 2584903a060): reference 4,069; candidate 1,953 generic cells; reduction 2,116 cells (52.00%).
- Exact algebraic proof of the scored mapped gate netlist against the signed dot-product polynomial modulo 2^19, with sign extension: proved.
- Icarus Verilog 12.0: independent Python-golden functional simulation passed all 75,540 deterministic vectors for both reference and candidate; the deliberately incorrect reference mutation was rejected.
- RTL SHA-256: `2bad07671f4fd9dabbea345e2fd4dc301d1c4492aa753aa44b818a516b4b7b88`.
- Reference SHA-256: `a41f047a8bebbce72cf331b7fcad1d61d4f9e6e6ff6b854a1cbfbd1a274b3ab5`.
- Vector SHA-256: `10fdd1936a39fbfc1006889a8162b5be347cee37caa02ef5c6c587706f7d3b6a`.
- RTL and vector hashes matched across the independent gates.

For an inspected candidate, reproduce in a disposable, credential-free environment with the pinned tools:

```sh
python3 tools/fast_judge.py submissions/zcqsaz-compressor/dot8.sv --engine native
python3 tools/verify_kernels.py --track inference --workers 2 --trusted-candidate submissions/zcqsaz-compressor/dot8.sv
```

# Limitations

Only generic logic cell count and exact functional correctness are established. No physical area, timing, power, bandwidth, manufacturing cost, or post-route PPBA result is claimed. The recorded Codex attribution is the submitter's disclosure; no claim is made about the contributor's identity or nationality.
