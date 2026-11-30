---
layout: project
title: "Axiom: Measuring Judgments in Embedding Models"
year: 2026
category: "Research"
order: 2
abstract: "Axiom compares how embedding models position ideologically loaded terms relative to judgment words. The project explores semantic axes, normalization and disagreements between models, with a paper, code and an interactive essay."
image: "/assets/images/do-models-dream/axiom.png"
paper_url: "https://github.com/matthewhaynesonline/Axiom/blob/main/paper/paper.pdf"
gh_url: "https://github.com/matthewhaynesonline/Axiom"
demo_url: "https://huggingface.co/spaces/matthewhaynesonline/axiom-explorer"
demo_note: "Explore the Axiom results in your browser."
yt_id: "xDg8kd9nopQ"
collection_url: "https://huggingface.co/collections/matthewhaynesonline/axiom"
---

## The question

Embedding models turn text into embeddings: geometric representations used in search and recommendation systems. Axiom asks how their representations of ideological terms relate to evaluative words and how those relationships differ between models. **Put simply: do likely cultural values of a models origin present in anyway the model's output?**

The [interactive essay]({{ '/essays/do-models-dream.html' | relative_url }}) walks through semantic axis projection, normalization and the choices that shape the comparison. The [paper]({{ page.paper_url | escape }}) and [Hugging Face collection]({{ page.collection_url | escape }}) provide the accompanying research artifacts.

## Interpretation

These comparisons measure geometric associations. Downstream ranking effects are plausible but remain unmeasured at scale. The essay distinguishes that interpretation from its direct measurements and explains why MTEB does not measure ideology. Read the [essay's discussion]({{ '/essays/do-models-dream.html' | relative_url }}) alongside the results.
