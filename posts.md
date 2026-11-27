---
layout: default
title: "Posts"
ruled_heading: true
---

<ul class="index-list">
  {% for post in site.posts %}
    <li>
      {% include post_teaser.html %}
    </li>
  {% endfor %}
</ul>
