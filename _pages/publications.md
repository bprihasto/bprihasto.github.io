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
  <nav class="pub-sections" aria-label="{% if lang == 'id' %}Bagian publikasi{% else %}Publication sections{% endif %}">
    <a href="#publications-{{ lang }}">{% if lang == 'id' %}Jurnal{% else %}Journals{% endif %}</a>
    <a href="#conferences-{{ lang }}">{% if lang == 'id' %}Prosiding{% else %}Conference papers{% endif %}</a>
    <a href="#books-{{ lang }}">{% if lang == 'id' %}Buku{% else %}Books{% endif %}</a>
    <a href="#undated_ip-{{ lang }}">{% if lang == 'id' %}Hak cipta{% else %}Copyright{% endif %}</a>
  </nav>
  <h2 id="publications-{{ lang }}">{% if lang == 'id' %}Artikel jurnal{% else %}Journal articles{% endif %}</h2>
  {% assign journals = site.data.buildin_publications | where: 'group', 'journal' %}
  <p>{% if lang == 'id' %}Label indeks mengikuti Rekap Publikasi di Buildin. Entri tanpa label tidak berarti tidak terindeks.{% else %}Index labels follow the Buildin publication register. An unlabeled entry is not necessarily unindexed.{% endif %}</p>
  <div class="pub-filter" hidden>
    <label for="pub-index-{{ lang }}">{% if lang == 'id' %}Filter indeks jurnal{% else %}Filter by journal index{% endif %}</label>
    <select id="pub-index-{{ lang }}" aria-controls="journal-list-{{ lang }}">
      <option value="all">{% if lang == 'id' %}Semua jurnal{% else %}All journals{% endif %}</option>
      <option value="scopus">Scopus</option>
      <option value="sinta">SINTA</option>
    </select>
    <span role="status" class="pub-filter-count"></span>
  </div>
  {% assign journal_list_id = 'journal-list-' | append: lang %}
  {% include buildin-publications-list.html records=journals lang=lang list_id=journal_list_id %}
  <h2 id="conferences-{{ lang }}">{% if lang == 'id' %}Prosiding{% else %}Conference papers{% endif %}</h2>
  {% assign conferences = site.data.buildin_publications | where: 'group', 'conference' %}
  {% include buildin-publications-list.html records=conferences lang=lang %}
  <h2 id="books-{{ lang }}">{% if lang == 'id' %}Buku{% else %}Books{% endif %}</h2>
  {% assign books = site.data.buildin_publications | where: 'group', 'book' %}
  {% include buildin-publications-list.html records=books lang=lang %}
  <h2 id="undated_ip-{{ lang }}">{% if lang == 'id' %}Hak cipta tercatat{% else %}Copyright registrations{% endif %}</h2>
  {% assign registrations = site.data.buildin_publications | where: 'group', 'ip' %}
  {% include buildin-publications-list.html records=registrations lang=lang %}
</section>
{% endfor %}
