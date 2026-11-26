---
layout: project
title: "CRAP: language models emitting executable bytes"
year: 2026
category: "Research"
order: 1
abstract: "Can a language model generate a working executable directly from a request? CRAP (Compiler Replacement for Assembling Programs) trains and evaluates that idea on tiny Linux programs. The evaluation runs the output and checks its behavior, so plausible bytes are not enough."
image: "/assets/images/crap/crap-train.png"
paper_url: "https://github.com/matthewhaynesonline/crap-public/blob/main/paper/paper.pdf"
weights_url: "https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1"
demo_url: "https://huggingface.co/spaces/matthewhaynesonline/crap-demo"
demo_note: "First model load downloads about 3.6 GiB; inference runs on your computer."
gh_url: "https://github.com/matthewhaynesonline/crap-public"
yt_id: "55IBMzFQNYU"
---

## Result and scope

**CRAP v1.1, a LoRA on Gemma-4-E2B-it, passes 20 of 23 items (87.0%) for programs that print a short string and/or exit with a code as raw Linux x86-64 ELF bytes.** This legacy validation split also guided checkpoint selection and corpus development; it is not an untouched final test. v1.1 ties v1 on these 23 items.

Separately, v1.1 passes **26 of 40 out of distribution novel-string items (65%)**. This is a different evaluation axis, not part of the 20 of 23 result. See the [technical report, section 7 and Table 3 (page 11), section 8 and the limitations (page 16)](https://github.com/matthewhaynesonline/crap-public/blob/main/paper/paper.pdf).

An item passes only when the generated hex decodes into a structurally valid ELF, executes and produces the expected output and exit code. The comparison strips one trailing newline. The [model card](https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1#eval-results) describes the execution checks.

## Limitations

- These are tiny programs in a narrow task family. The results do not establish accuracy on arbitrary programs, other languages or other platforms.
- The reported evaluation uses one base model, LoRA only, greedy decoding and f16 serving. The counts are small and do not estimate how much a rerun would vary.
- Corpus composition, dataset size and exit-code coverage changed between training runs, so the comparisons do not isolate a cause for the gains.
- The browser demo uses quantized weights. The headline evaluation is not a browser benchmark; see the [model card's quantized evaluation](https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1#quantized-v11-evaluation) for its separate measurements and limits.

These limits come from the [report's discussion (section 9, pages 15-16)](https://github.com/matthewhaynesonline/crap-public/blob/main/paper/paper.pdf).

## Explore the work

- [Original post: Compilers are Overrated]({{ '/2026/07/19/compilers-overrated.html' | relative_url }}) - the build story and video companion.
- [v1.1 collection](https://huggingface.co/collections/matthewhaynesonline/crap11) and [GGUF weights](https://huggingface.co/matthewhaynesonline/gemma-4-E2B-it-crap-1.1-gguf).
- [Demo setup and limitations](https://github.com/matthewhaynesonline/crap-public/blob/main/crapped/README.md) - first model load downloads about 3.6 GiB into the browser's cache. The demo is linked above and loads only when you choose to visit and download the model.
