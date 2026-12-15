---
phase: "01"
slug: build-correctness-and-verified-content-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-12-14
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Existing npm scripts; no test runner in baseline |
| **Config file** | `package.json` and `eslint.config.mjs` |
| **Quick run command** | `npm run lint` |
| **Full suite command** | `npm run lint && npm run build` |
| **Estimated runtime** | ~60 seconds |

## Sampling Rate

- **After every task commit:** Run `npm run lint`
- **After every plan wave:** Run `npm run lint && npm run build`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 60 seconds

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 1-01 | 01 | 1 | BLD-01, BLD-04 | T-1-01 | No empty App Router modules remain | build | `npm run build` | ❌ W0 | ⬜ pending |
| 1-02 | 01 | 1 | CONT-01, CONT-02, CONT-04, CONT-05, EVD-01, EVD-03 | T-1-02 | Publish only resume-backed or confirmed facts | static review | `npm run lint` | ❌ W0 | ⬜ pending |
| 1-03 | 01 | 1 | AST-01, AST-04, AST-05, EVD-05 | T-1-03 | No fake contact API or unverified public link is shipped | source/browser review | `npm run build` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

## Wave 0 Requirements

- [ ] Build a clean production baseline after placeholder cleanup.
- [ ] Existing lint/build commands cover source and framework route correctness.
- [ ] Manual browser verification of resume download and profile destinations.

*Existing infrastructure covers all baseline build requirements. No unit test framework is needed for this static source/content cleanup.*

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Resume PDF opens and downloads | AST-01 | Browser download behavior and PDF content are manual checks | Open `/Mayur_Khandare_Resume.pdf`, confirm the PDF opens, and download one copy. |
| Profile destinations belong to Mayur | AST-04, EVD-05 | Ownership cannot be proven safely by source inspection alone | Open GitHub and LinkedIn URLs, confirm Mayur's identity and intended public profile. |
| Email destination is correct | AST-04 | Delivery ownership requires real recipient confirmation | Confirm `mayur2006khandare@gmail.com` is the intended public contact address. |
| Education facts are confirmed | CONT-05, EVD-03 | Resume conflicts with the master requirements | Confirm degree wording, university, and 2024–2028 or 2024–Present period before publishing. |

*If none: "All phase behaviors have automated verification."*

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter after validation

**Approval:** pending
