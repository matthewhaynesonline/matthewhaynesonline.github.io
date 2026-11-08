---
layout: home
title: "Research and projects"
---

<div class="page-frame">
  <!-- Hero -->
  <section class="hero">
    <h1 class="hero-name t-signature">Matthew Haynes</h1>

    <div class="hero-tagline">Experiments in model behavior and evaluation</div>
    <p>I build small experiments, publish the artifacts and explain what the results support. Start with CRAP's executable-byte generation or Axiom's embedding-model comparisons.</p>

    <div class="hero-actions">
      <a class="pill-btn pill-btn--primary pill-btn--plain" href="https://www.youtube.com/@matthewhaynesonline">YouTube ↗</a>
      <a class="pill-btn pill-btn--plain" href="https://github.com/matthewhaynesonline">GitHub ↗</a>
      <a class="pill-btn pill-btn--plain" href="https://huggingface.co/matthewhaynesonline">Hugging Face ↗</a>
    </div>
  </section>

  <section class="home-section" aria-labelledby="research-heading">
    <div class="section-head">
      <h2 id="research-heading" class="section-label t-kicker">Research projects</h2>
      <a class="section-more" href="{{ '/projects.html' | relative_url }}">All projects</a>
    </div>
    {% include project_cards.html %}
  </section>

  <!-- Featured essay -->
  <section class="home-section">
    <div class="section-head mb-4">
      <div class="section-label t-kicker">Featured essay</div>
      <a class="section-more" href="{{ '/essays.html' | relative_url }}">All essays &rarr;</a>
    </div>

    {% for post in site.essays limit:1 %}
    {% assign words = post.content | strip_html | number_of_words %}
    {% assign read_time = words | divided_by: 200 %}
    {% if read_time < 1 %}{% assign read_time = 1 %}{% endif %}
    <div class="featured-grid">
      <div>
        <div class="t-meta mb-3">
          <span>{{ post.date | date: "%b %d, %Y" }}</span>
          <span class="meta-sep">/</span>
          <span>{{ read_time }} min read</span>
        </div>

        <a class="featured-title" href="{{ post.url }}">{{ post.title }}</a>

        <div class="featured-dek">{{ post.excerpt }}</div>
      </div>

      {% if post.banner_img %}
      <a class="featured-banner" href="{{ post.url }}" aria-hidden="true" tabindex="-1">
        <img src="{{ post.banner_img }}" alt="" />
      </a>
      {% endif %}
    </div>
    {% endfor %}
  </section>

  <!-- Latest posts -->
  <section class="home-section">
    <div class="section-head">
      <div class="section-label t-kicker">Latest posts</div>
      <a class="section-more" href="{{ '/posts.html' | relative_url }}">All posts &rarr;</a>
    </div>

    <ul class="index-list">
      {% assign research_posts = site.posts | where: 'research', true %}
      {% assign other_posts = site.posts | where_exp: 'post', 'post.research != true' %}
      {% assign ordered_posts = research_posts | concat: other_posts %}
      {% for post in ordered_posts limit:3 %}
      <li>
        {% include post_teaser.html %}
      </li>
      {% endfor %}
    </ul>
  </section>
</div>
