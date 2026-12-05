---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
redirect_from:
  - /resume
search_index: true
seo_title: "Publikasi Bima Prihasto | SLD Lab"
description: "Rekap publikasi ilmiah Bima Prihasto: artikel jurnal, prosiding, buku, dan hak cipta."
---

{% assign languages = 'id,en' | split: ',' %}
{% for lang in languages %}
<section class="lang-{{ lang }}" lang="{{ lang }}">
  {% if lang == 'id' %}
  <p>Sumber: Rekap Publikasi di Buildin.</p>
  {% else %}
  <p>Source: publication register in Buildin.</p>
  {% endif %}
  <h2 id="publications-{{ lang }}">{% if lang == 'id' %}Artikel jurnal dan prosiding{% else %}Journal articles and conference papers{% endif %}</h2>
  {% assign publications = site.data.buildin_publications | where_exp: 'record', 'record.group != "book"' | where_exp: 'record', 'record.group != "ip"' %}
  {% include buildin-publications-list.html records=publications lang=lang %}
  <h2 id="books-{{ lang }}">{% if lang == 'id' %}Buku{% else %}Books{% endif %}</h2>
  {% assign books = site.data.buildin_publications | where: 'group', 'book' %}
  {% include buildin-publications-list.html records=books lang=lang %}
  <h2 id="undated_ip-{{ lang }}">{% if lang == 'id' %}Hak cipta tercatat{% else %}Copyright registrations{% endif %}</h2>
  {% assign registrations = site.data.buildin_publications | where: 'group', 'ip' %}
  {% include buildin-publications-list.html records=registrations lang=lang %}
</section>
{% endfor %}
