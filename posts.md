---
layout: default
title: "Posts"
# dek: "Short and sweet. Most come with a video and runnable code."
---

<ul class="index-list mt-4">
  {% assign research = site.posts | where: 'research', true %}
  {% assign other = site.posts | where_exp: 'post', 'post.research != true' %}
  {% assign ordered = research | concat: other %}
  {% for post in ordered %}
    <li>
      {% include post_teaser.html %}
    </li>
  {% endfor %}
</ul>
