---
layout: home
title: "Research and projects"
---

<div class="page-frame">
  <!-- Hero -->
  <section class="hero" aria-label="Introduction">
    {% comment %} Inline block so the subtitle's right edge lines up with the name's. {% endcomment %}
    <div class="d-inline-block">
      <h1 class="hero-name display-hero fw-semibold lh-1 mb-0">Matthew<br>Haynes</h1>
      <div class="hero-tagline font-serif text-end text-body-secondary">Code &amp; Content</div>
    </div>
  </section>

  <section class="home-section border-bottom" aria-labelledby="research-heading">
    <div class="section-head d-flex align-items-baseline justify-content-between">
      <h2 id="research-heading" class="t-kicker mb-0">Research projects</h2>
      <a class="section-more" href="{{ '/projects.html' | relative_url }}">All projects</a>
    </div>
    {% include project_cards.html %}
  </section>

  <!-- Featured essay -->
  <section class="home-section border-bottom">
    <div class="section-head d-flex align-items-baseline justify-content-between">
      <div class="t-kicker">Featured essay</div>
      <a class="section-more" href="{{ '/essays.html' | relative_url }}">All essays &rarr;</a>
    </div>

    {% for post in site.essays limit:1 %}
    {% assign words = post.content | strip_html | number_of_words %}
    {% assign read_time = words | divided_by: 200 %}
    {% if read_time < 1 %}{% assign read_time = 1 %}{% endif %}
    <div class="row g-4 g-md-5 align-items-center">
      <div class="col-md-6">
        <a class="featured-title font-serif fw-semibold d-block" href="{{ post.url }}">{{ post.title }}</a>

        <div class="t-meta mt-3">
          <span>{{ post.date | date: "%b %d, %Y" }}</span>
          <span class="meta-sep">/</span>
          <span>{{ read_time }} min read</span>
        </div>

        <div class="featured-dek font-serif mt-3">{{ post.excerpt }}</div>
      </div>

      {% if post.banner_img %}
      <div class="col-md-6">
        <a class="ratio ratio-4x3 d-block" href="{{ post.url }}" aria-hidden="true" tabindex="-1">
          <img class="object-fit-cover" src="{{ post.banner_img }}" alt="" />
        </a>
      </div>
      {% endif %}
    </div>
    {% endfor %}
  </section>

  <!-- Latest posts -->
  <section class="home-section">
    <div class="section-head d-flex align-items-baseline justify-content-between mb-2">
      <div class="t-kicker">Latest posts</div>
      <a class="section-more" href="{{ '/posts.html' | relative_url }}">All posts &rarr;</a>
    </div>

    <ul class="list-unstyled mb-0">
      {% assign research_posts = site.posts | where: 'research', true %}
      {% assign other_posts = site.posts | where_exp: 'post', 'post.research != true' %}
      {% assign ordered_posts = research_posts | concat: other_posts %}
      {% for post in ordered_posts limit:5 %}
      <li class="post-row d-flex flex-wrap align-items-baseline column-gap-5 row-gap-1 py-3 border-bottom">
        <span class="post-row-date t-meta">{{ post.date | date: "%b %d, %Y" }}</span>
        <a class="post-row-title font-serif link-plain" href="{{ post.url }}">{{ post.title }}</a>
      </li>
      {% endfor %}
    </ul>
  </section>
</div>
