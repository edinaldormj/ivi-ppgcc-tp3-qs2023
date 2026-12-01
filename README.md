# A anatomia da excelência universitária

[Abrir o notebook público de reprodução · versão 1.1](https://github.com/edinaldormj/ivi-ppgcc-tp3-qs2023/blob/4d2cd26fdecdfe3539d94a886e2d490e4964e973/notebooks/reportagem.ipynb)

**Como a escolha de um indicador muda a leitura de um ranking universitário?** Este projeto da disciplina Introdução à Visualização da Informação, do PPGCC/UFPA, investiga essa pergunta a partir do QS World University Rankings 2023. A reportagem interativa foi desenvolvida em Python e Vega-Altair.

O percurso começa pela leitura de posições, empates e faixas. Em seguida, o leitor examina perfis institucionais, investiga associações entre indicadores de contexto e experimenta diferentes pesos para as dimensões de desempenho.

## Entrega e avaliação

Os incrementos 5A a 5E do Work 5 foram concluídos. O proprietário aprovou a versão 1.1 e autorizou a publicação do notebook de reprodução em 1º de dezembro de 2026. O organizador emitiu parecer de **aceite com ressalvas** para o produto acadêmico.

A cópia acadêmica no Colab contém 15 células Python executadas e 12 painéis salvos. A cópia pública contém o texto e o código. Nela, a execução com os insumos autorizados gera os gráficos e o simulador na sessão do leitor.

## Como reproduzir os gráficos

1. Solicite ao responsável pelo projeto ou pela disciplina o acesso autorizado aos seis arquivos da edição utilizada. Os nomes exatos são `universidades_qs_2023.csv`, `mapa_geografico.csv`, `geo.txt`, `contexto_paises.csv`, `metricas_qs_paises.csv` e `nobel_paises.csv`.
2. Baixe o notebook público pelo link no início desta página e abra-o no Colab. No painel **Arquivos**, crie a pasta `inputs` no diretório de trabalho e envie os seis arquivos para ela. Se já estiverem em outra pasta acessível à sessão, defina a variável de ambiente `TP3_DADOS` com esse caminho antes da célula de carga.
3. Selecione **Ambiente de execução → Executar tudo**. A célula de carga verifica o SHA-256 de cada arquivo. Se faltar um insumo ou sua assinatura divergir, confira o nome e obtenha a cópia correspondente ao manifesto. A renderização dos gráficos usa as bibliotecas Vega pelo jsDelivr.

## Evidências e limites

O Work 5 registrou 17 testes quantitativos aprovados, 140 verificações funcionais e de layout aprovadas e 24 verificações específicas de cor, legenda e contorno concluídas com êxito. O organizador recalculou, entre outros resultados, as 221 associações territoriais e os índices e postos de 1.303 instituições para 15 combinações válidas de pesos. [Consultar os resultados e o alcance das contraprovas](docs/work5/validacao.md).

Ainda é preciso confirmar o acesso aos seis insumos e a execução no perfil do professor. A divulgação aberta dos extratos, das saídas com dados incorporados e dos rankings simulados depende das condições de cada fonte e das autorizações aplicáveis.

## Documentação

- [Metodologia da investigação](docs/metodologia.md)
- [Percurso editorial](docs/work5/leitura.md) e [explorações interativas](docs/work5/exploracao.md)
- [Fluxo de desenvolvimento do Work 5](docs/fluxo-work-5.md)
