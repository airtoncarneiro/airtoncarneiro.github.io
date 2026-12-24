---
layout: ../../../../layouts/PostLayout.astro
title: "Você comete este erro no Left Join?"
dateLabel: "13/07/2024"
description: "Um erro comum ao usar filtros na cláusula WHERE com Left Join — e como manter todos os registros da tabela principal."
tags: ["sql", "left-join"]
---

Imagina que está chegando o dia das crianças e que sua empresa irá promover uma confraternização entre **todos os funcionários** e também oferecer um espaço de brincadeiras **para os filhos** daqueles que tiverem. Então, você recebe como missão entregar a relação de todos os funcionários e seus respectivos filhos menores de 18 anos.

Vamos supor que temos as tabelas `FUNCIONARIO` e `DEPENDENTE` (você também pode testar o cenário no [db<>fiddle](https://dbfiddle.uk/?rdbms=sqlserver_2016&fiddle=70d84946a39ee6ae487e93fa4ec7fbf2)):

| FUNCIONARIO (id, nome) | DEPENDENTE (func_id, nome, idade) |
| --- | --- |
| `1` · José Bonifácio | `1` · Filho A · `10` anos |
| `2` · Pe. José de Anchieta | *(sem dependentes ou apenas >= 18)* |

Você começa a fazer a consulta SQL e sabe que nem todos os funcionários possuem filhos. Assim, você usa o `LEFT JOIN` e monta a seguinte query:

```sql
SELECT
  F.nome  AS func_nome,
  D.nome  AS depend_nome,
  D.idade AS depend_idade
FROM FUNCIONARIO F
LEFT JOIN DEPENDENTE D
  ON D.func_id = F.id
WHERE D.idade < 18
```

Por incrível que pareça, já vi muitas consultas com este tipo de erro. Se você não percebeu o problema, veja o retorno da query:

| func_nome | depend_nome | depend_idade |
| --- | --- | --- |
| José Bonifácio | Filho A | 10 |

Como percebido, temos o funcionário *José Bonifácio* na lista e o *Pe. José de Anchieta*, **não**. O resultado esperado deveria incluir **todos os funcionários**, mantendo `NULL` para quem não tem dependente menor de 18 anos:

| func_nome | depend_nome | depend_idade |
| --- | --- | --- |
| José Bonifácio | Filho A | 10 |
| Pe. José de Anchieta | `NULL` | `NULL` |

### Por que o erro acontece?

Porque quando levamos algum campo da tabela da direita (`D.idade`, que pertence à tabela do `LEFT JOIN`) para a cláusula `WHERE`, os registros com `NULL` são descartados e o otimizador do SGBD passa a executar um **`INNER JOIN`** na prática!

Assim, a consulta certa leva o filtro para a própria condição do `ON`:

```sql
SELECT
  F.nome  AS func_nome,
  D.nome  AS depend_nome,
  D.idade AS depend_idade
FROM FUNCIONARIO F
LEFT JOIN DEPENDENTE D
  ON D.func_id = F.id
 AND D.idade < 18
```

Dessa forma, o banco mantém o **`LEFT JOIN`** no plano de execução, preservando todos os funcionários e filtrando apenas os dependentes menores de 18 anos.

Concluindo, refaço a pergunta: **Você comete este erro no Left Join?**
