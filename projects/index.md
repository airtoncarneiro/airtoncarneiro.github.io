---
layout: default
title: Projetos
description: Projetos de Engenharia de Dados, Databricks, AWS, Apache Spark, Terraform e GenAI.
---

<h1>Projetos</h1>
<p class="lead">Repositórios selecionados que demonstram arquitetura de plataformas de dados, streaming e ETL serverless na AWS, infraestrutura como código e aplicações práticas de GenAI.</p>

<section class="section">
  <h2>Destaques em Engenharia de Dados &amp; Cloud</h2>
  <div class="cards two-col">
    <article class="card">
      <span class="card-badge">Databricks · Lakehouse · GenAI</span>
      <h3>Plataforma YouTube Lakehouse + GenAI</h3>
      <p>Databricks Asset Bundle completo (<code>databricks.yml</code>) com arquitetura Medalhão, tabelas Delta, Unity Catalog, Serverless Jobs, observabilidade, metric views para Databricks Genie e evolução para RAG/LLM.</p>
      <p class="tags">Databricks · Python · SQL · Unity Catalog · Delta Lake</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/youtube-genai-platform" target="_blank" rel="noopener">Ver repositório →</a>
    </article>

    <article class="card">
      <span class="card-badge">21 ★ · 6 forks · Spark</span>
      <h3>Ambiente Apache Spark + Jupyter</h3>
      <p>Cluster Apache Spark 3.5.1 conteinerizado com Spark Master, Workers escaláveis, History Server, Jupyter Lab, VS Code Devcontainer e exemplo de profiling com <code>sparkmeasure</code>.</p>
      <p class="tags">Apache Spark · Docker · Jupyter · Devcontainer</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/dev-spark-jupyter" target="_blank" rel="noopener">Ver repositório →</a>
    </article>

    <article class="card">
      <span class="card-badge">Terraform · Streaming AWS</span>
      <h3>Infraestrutura AWS Orientada a Eventos (IaC)</h3>
      <p>Provisionamento completo via Terraform (HCL) de API Gateway, EventBridge, Kinesis Data Stream, Kinesis Firehose, AWS Lambda e S3, com produtores e consumidores em Python.</p>
      <p class="tags">Terraform · AWS EventBridge · Kinesis · Lambda · S3</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/iac_aws_eventbridge" target="_blank" rel="noopener">Ver repositório →</a>
    </article>

    <article class="card">
      <span class="card-badge">AWS SAM · Serverless ETL</span>
      <h3>ETL Orientado a Eventos na AWS</h3>
      <p>Crawler e pipeline ETL distribuído em 3 estágios desacoplados via Amazon SQS, AWS Lambda (Python 3.12) e S3, empacotado com AWS SAM e Makefile.</p>
      <p class="tags">Python · AWS Lambda · SQS · S3 · AWS SAM</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/etl-ludopedia" target="_blank" rel="noopener">Ver repositório →</a>
    </article>
  </div>
</section>

<section class="section">
  <h2>DataOps, GenAI &amp; Ingestão</h2>
  <div class="cards two-col">
    <article class="card">
      <span class="card-badge">MCP · Multi-LLM</span>
      <h3>Consensus LLM MCP</h3>
      <p>Servidor MCP (Model Context Protocol) em Python que executa 2 rodadas de consenso e revisão cruzada entre múltiplos modelos LLM via OpenRouter para selecionar a melhor resposta.</p>
      <p class="tags">Python · MCP · OpenRouter · Testes</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/consensus-llm-mcp" target="_blank" rel="noopener">Ver repositório →</a>
    </article>

    <article class="card">
      <span class="card-badge">1 ★ · DataOps · Linting</span>
      <h3>Pre-commit Hooks para Dados</h3>
      <p>Ambiente Dockerizado de qualidade e padronização de código com hooks de <code>pre-commit</code> integrando <code>SQLFluff</code>, <code>Ruff</code> e <code>yamllint</code>.</p>
      <p class="tags">Docker · SQLFluff · Ruff · pre-commit</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/pre-commit-my-example" target="_blank" rel="noopener">Ver repositório →</a>
    </article>

    <article class="card">
      <span class="card-badge">SQL · GenAI · PostgreSQL</span>
      <h3>Tutor AI de SQL (v2)</h3>
      <p>Aplicação adaptativa para ensino de SQL com execução em sandbox PostgreSQL, catálogo de exercícios, migrações e interface Streamlit em Docker Compose.</p>
      <p class="tags">Python · PostgreSQL · Streamlit · Docker</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/tutor-ai-v2" target="_blank" rel="noopener">Ver repositório →</a>
    </article>

    <article class="card">
      <span class="card-badge">Dados Públicos · Docker</span>
      <h3>Ingestão TSE DivulgaCandContas</h3>
      <p>Microsserviços Python conteinerizados para consumo das APIs públicas do TSE e extração estruturada de dados eleitorais e declarações de bens.</p>
      <p class="tags">Python · Docker · REST APIs</p>
      <a class="text-link" href="https://github.com/airtoncarneiro/TSE-DivulgaCandContas-Docker" target="_blank" rel="noopener">Ver repositório →</a>
    </article>
  </div>
</section>

<section class="section">
  <p>Explore todos os repositórios públicos diretamente no meu <a class="text-link" href="https://github.com/airtoncarneiro?tab=repositories" target="_blank" rel="noopener">GitHub →</a></p>
</section>
