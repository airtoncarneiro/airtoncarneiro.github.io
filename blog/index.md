---
layout: default
title: Blog
description: Artigos técnicos sobre Engenharia de Dados, SQL, AWS, Feature Engineering e desenvolvimento.
---

<h1>Blog &amp; Artigos Técnicos</h1>
<p class="lead">Aprendizados práticos sobre SQL, AWS, Engenharia de Dados e ferramentas de desenvolvimento.</p>

<section class="section">
  <h2>Publicações no site</h2>
  <div class="post-list">
    {% for post in site.posts %}
    <article class="post-item">
      <h3><a href="{{ post.url }}">{{ post.title }}</a></h3>
      <div class="post-meta">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time>
        {% if post.tags and post.tags.size > 0 %}
          <span>·</span>
          <span>{{ post.tags | join: " · " }}</span>
        {% endif %}
      </div>
      {% if post.description %}
        <p>{{ post.description }}</p>
      {% endif %}
      <a class="text-link" href="{{ post.url }}">Ler artigo →</a>
    </article>
    {% endfor %}
  </div>
</section>

<section class="section">
  <h2>Artigos em destaque no LinkedIn</h2>
  <div class="cards two-col">
    <article class="card">
      <span class="card-badge">LinkedIn · Feature Engineering</span>
      <h3>Como organizar Feature Groups para Modelos de Machine Learning</h3>
      <p>Boas práticas para estruturar Books de Variáveis, modularizar SQLs monolíticos e garantir governança e reutilização em ML.</p>
      <a class="text-link" href="https://br.linkedin.com/in/airton-carneiro" target="_blank" rel="noopener">Ver no LinkedIn →</a>
    </article>
    <article class="card">
      <span class="card-badge">LinkedIn · Dados Públicos</span>
      <h3>Insights extraídos do TSE usando Scrapy e Google Data Studio</h3>
      <p>Coleta de dados de candidatos das eleições com Scrapy e visualização analítica em dashboard público.</p>
      <a class="text-link" href="https://br.linkedin.com/in/airton-carneiro" target="_blank" rel="noopener">Ver no LinkedIn →</a>
    </article>
  </div>
</section>
