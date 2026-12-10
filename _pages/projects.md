---
layout: page
title: projects
permalink: /projects/
description: Interactive tools and data from my research.
nav: true
nav_order: 2
# display_categories: [work, fun] # re-enable once there are several categories
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>

## How to cite TEMPURA

If you use [TEMPURA](/assets/livetem/) or its images in your work, please cite:

> Vallejos-Burgos, F. (2026). _TEMPURA: live multislice HRTEM simulation in the web browser_ (Version 1.6.0) [Computer software]. Zenodo. [https://doi.org/10.5281/zenodo.24748140](https://doi.org/10.5281/zenodo.24748140)

If you use its 78 porous carbon models, please also cite Vallejos-Burgos _et al._, _Carbon_ 215 (2023) 118431, [doi:10.1016/j.carbon.2023.118431](https://doi.org/10.1016/j.carbon.2023.118431).

The [BibTeX entry](/publications/) is on the publications page. The DOI [10.5281/zenodo.24748139](https://doi.org/10.5281/zenodo.24748139) always points to the latest version.
