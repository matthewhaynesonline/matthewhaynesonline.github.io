---
layout: default
title: "Posts"
---

<ul class="index-list mt-4">
  {% for post in site.posts %}
    <li>
      {% include post_teaser.html %}
    </li>
  {% endfor %}
</ul>
