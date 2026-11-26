---
layout: default
title: "Essays"
---

<ul class="index-list mt-4">
  {% assign essays = site.essays | sort: 'date' | reverse %}
  {% for post in essays %}
    <li>
      {% include post_teaser.html show_thumb=true %}
    </li>
  {% endfor %}
</ul>
