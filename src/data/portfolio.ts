export interface Project {
  number: string;
  title: string;
  colorClass: string;
  summary: string;
  bullets: string[];
  tech: string[];
  repoUrl: string;
  repoLabel: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    number: '1',
    title: 'Plataforma YouTube Lakehouse + GenAI',
    colorClass: 'bg-sky',
    summary: 'Databricks Asset Bundle completo para ingestão, observabilidade e consumo analítico/IA.',
    bullets: [
      'Arquitetura Medalhão com tabelas Delta e Unity Catalog.',
      'Serverless Jobs, observabilidade e metric views para Databricks Genie.',
      'Base estruturada para evolução de camada RAG e LLMs.',
    ],
    tech: ['Databricks', 'Python', 'SQL', 'Unity Catalog', 'Delta Lake'],
    repoUrl: 'https://github.com/airtoncarneiro/youtube-genai-platform',
    repoLabel: 'github.com/airtoncarneiro/youtube-genai-platform',
    featured: true,
  },
  {
    number: '2',
    title: 'Ambiente Apache Spark + Jupyter (21 ★)',
    colorClass: 'bg-mint',
    summary: 'Cluster Apache Spark 3.5.1 conteinerizado pronto para desenvolvimento e tuning.',
    bullets: [
      'Spark Master, Workers escaláveis e Spark History Server.',
      'Jupyter Lab + VS Code Devcontainer prontos para uso.',
      'Exemplo de profiling de performance com sparkmeasure.',
    ],
    tech: ['Apache Spark', 'Docker', 'Jupyter', 'Devcontainer'],
    repoUrl: 'https://github.com/airtoncarneiro/dev-spark-jupyter',
    repoLabel: 'github.com/airtoncarneiro/dev-spark-jupyter',
    featured: true,
  },
  {
    number: '3',
    title: 'Infraestrutura AWS Orientada a Eventos',
    colorClass: 'bg-yellow',
    summary: 'Provisionamento completo via Terraform (HCL) para streaming e mensageria na AWS.',
    bullets: [
      'API Gateway, EventBridge, Kinesis Data Stream e Firehose.',
      'Consumidores em AWS Lambda e armazenamento no Amazon S3.',
      'Produtores e handlers Python prontos para deploy em IaC.',
    ],
    tech: ['Terraform', 'EventBridge', 'Kinesis', 'Lambda', 'S3'],
    repoUrl: 'https://github.com/airtoncarneiro/iac_aws_eventbridge',
    repoLabel: 'github.com/airtoncarneiro/iac_aws_eventbridge',
    featured: true,
  },
  {
    number: '4',
    title: 'ETL Serverless na AWS (SAM)',
    colorClass: 'bg-pink',
    summary: 'Crawler e pipeline ETL distribuído em 3 estágios desacoplados na AWS.',
    bullets: [
      'Orquestração assíncrona via filas Amazon SQS.',
      'Funções AWS Lambda (Python 3.12) com consolidação no S3.',
      'Empacotamento reproduzível com AWS SAM e Makefile.',
    ],
    tech: ['Python', 'AWS Lambda', 'SQS', 'S3', 'AWS SAM'],
    repoUrl: 'https://github.com/airtoncarneiro/etl-ludopedia',
    repoLabel: 'github.com/airtoncarneiro/etl-ludopedia',
    featured: true,
  },
  {
    number: '5',
    title: 'Consensus LLM MCP',
    colorClass: 'bg-lavender',
    summary: 'Servidor MCP em Python com consenso em 2 rodadas entre múltiplos modelos LLM.',
    bullets: [
      'Revisão cruzada entre 3 modelos via OpenRouter.',
      'Implementação local do Model Context Protocol com testes.',
    ],
    tech: ['Python', 'MCP', 'OpenRouter', 'LLMs'],
    repoUrl: 'https://github.com/airtoncarneiro/consensus-llm-mcp',
    repoLabel: 'github.com/airtoncarneiro/consensus-llm-mcp',
  },
  {
    number: '6',
    title: 'Pre-commit & DataOps Linting',
    colorClass: 'bg-peach',
    summary: 'Padronização e validação automática de código SQL, Python e YAML em Docker.',
    bullets: [
      'Regras configuradas com SQLFluff, Ruff e yamllint.',
      'Hooks reproduzíveis para qualidade de código em times de dados.',
    ],
    tech: ['Docker', 'SQLFluff', 'Ruff', 'pre-commit'],
    repoUrl: 'https://github.com/airtoncarneiro/pre-commit-my-example',
    repoLabel: 'github.com/airtoncarneiro/pre-commit-my-example',
  },
  {
    number: '7',
    title: 'Tutor AI de SQL (v2)',
    colorClass: 'bg-sky',
    summary: 'Plataforma adaptativa para prática de SQL com sandbox PostgreSQL e IA.',
    bullets: [
      'Execução segura de queries em PostgreSQL isolado via Docker.',
      'Catálogo de exercícios, migrações e interface Streamlit.',
    ],
    tech: ['Python', 'PostgreSQL', 'Streamlit', 'Docker'],
    repoUrl: 'https://github.com/airtoncarneiro/tutor-ai-v2',
    repoLabel: 'github.com/airtoncarneiro/tutor-ai-v2',
  },
  {
    number: '8',
    title: 'Ingestão TSE DivulgaCandContas',
    colorClass: 'bg-mint',
    summary: 'Microsserviços Python conteinerizados para extração de dados públicos eleitorais.',
    bullets: [
      'Consumo de APIs REST do TSE com roteamento por tarefas.',
      'Orquestração simples com Docker e Docker Compose.',
    ],
    tech: ['Python', 'Docker', 'REST APIs'],
    repoUrl: 'https://github.com/airtoncarneiro/TSE-DivulgaCandContas-Docker',
    repoLabel: 'github.com/airtoncarneiro/TSE-DivulgaCandContas-Docker',
  },
];
