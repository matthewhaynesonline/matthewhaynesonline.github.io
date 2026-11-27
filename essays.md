---
layout: default
title: "Essays"
ruled_heading: true
---

<ul class="index-list">
  {% assign essays = site.essays | sort: 'date' | reverse %}
  {% for post in essays %}
    <li>
      {% include post_teaser.html show_thumb=true %}
    </li>
  {% endfor %}
</ul>
