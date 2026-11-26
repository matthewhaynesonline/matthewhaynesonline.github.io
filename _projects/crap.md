---
layout: project
title: "CRAP: Language Models Emitting Executable Bytes"
year: 2026
category: "Research"
order: 1
abstract: "Can a language model directly generate a working executable? CRAP (Compiler Replacement for Assembling Programs) tests that idea on tiny Linux programs. The evaluation runs the output and checks its behavior, so plausible bytes are not enough."
image: "/assets/images/crap/crap-train.png"
paper_url: "https://github.com/matthewhaynesonline/crap-public/blob/main/paper/paper.pdf"
weights_url: "https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1"
demo_url: "https://huggingface.co/spaces/matthewhaynesonline/crap-demo"
demo_note: "Run CRAP locally in your browser. First model load downloads about 3.6 GiB."
gh_url: "https://github.com/matthewhaynesonline/crap-public"
yt_id: "55IBMzFQNYU"
---

## Result and Scope

**CRAP v1.1, a LoRA on Gemma-4-E2B-it, passes 20 of 23 items (87.0%) for programs that print a short string and / or exit with a code as raw Linux x86-64 ELF bytes.** This legacy validation split also guided checkpoint selection and corpus development; it is not an untouched final test. v1.1 ties v1 on these 23 items.

Separately, v1.1 passes **26 of 40 (65%) out of distribution novel string items**. This is different from the legacy validation, not part of the 20 of 23 result. See the [technical report, section 7 and Table 3 (page 11), section 8 and the limitations (page 16)](https://github.com/matthewhaynesonline/crap-public/blob/main/paper/paper.pdf).

An output passes when:

1. The generated hex decodes into a structurally valid ELF
2. It executes
3. It produces the expected output and exit code (the comparison strips one trailing newline).

The [model card](https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1#eval-results) describes the execution checks.

## Limitations

1. These are tiny programs with a narrow task (for time constrained independent researcher feasibility). The results do not establish accuracy on arbitrary programs, other languages or other platforms.
2. The reported evaluation uses one base model, LoRA only and greedy decoding, on the merged weights; an f16 GGUF serving run matched them on all but one out-of-distribution item. The counts are small and there is no estimate of how much the result would change if the model were trained again.
3. Corpus composition, dataset size and exit code coverage changed between training runs, so the comparisons do not isolate a cause for the gains, just the overall change in performance.
4. The browser demo uses quantized weights; see the [model card's quantized evaluation](https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1#quantized-v11-evaluation) for its separate measurements and limits.

These limits come from the [report's discussion (section 9, pages 15-16)](https://github.com/matthewhaynesonline/crap-public/blob/main/paper/paper.pdf).

## Explore the work

- [v1.1 collection](https://huggingface.co/collections/matthewhaynesonline/crap11) and [GGUF weights](https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1-gguf).
- [Demo setup and limitations (live demo linked above)](https://github.com/matthewhaynesonline/crap-public/blob/main/crapped/README.md).
