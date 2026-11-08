---
layout: default
title: "Essays"
dek: "Longer form. Thought provoking... maybe?"
---

<ul class="index-list mt-4">
  {% assign research = site.essays | where: 'research', true %}
  {% assign other = site.essays | where_exp: 'post', 'post.research != true' %}
  {% assign ordered = research | concat: other %}
  {% for post in ordered %}
    <li>
      {% include post_teaser.html show_thumb=true %}
    </li>
  {% endfor %}
</ul>
