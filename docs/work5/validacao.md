# Validação da versão 1.1

Os incrementos 5A–5E abrangeram a revisão editorial, o redesign das visualizações, o simulador de oito pesos, os ensaios de regressão e a entrega. O proprietário aprovou a versão 1.1 e autorizou sua publicação em 1º de dezembro de 2026. No parecer da mesma data, o organizador aceitou o produto acadêmico com ressalvas de acesso, validação hospedada e distribuição dos dados. [Notebook público no commit da publicação](https://github.com/edinaldormj/ivi-ppgcc-tp3-qs2023/blob/4d2cd26fdecdfe3539d94a886e2d490e4964e973/notebooks/reportagem.ipynb).

## Testes executados pelo Work 5

| Registro | Resultado | O que foi verificado |
| --- | --- | --- |
| `quantitativos.json` | 17 testes aprovados | Contagens, ausências, associações, distribuições e regressão dos cenários de pesos. |
| `interface.json` | 140 verificações aprovadas | Renderização local no Chromium, filtros, seleção retangular, zoom, busca, restauração e recálculo. Os ensaios incluíram larguras de 1.150 e 375 pixels. |
| `cores.json` | 24 verificações específicas bem-sucedidas | Destaque âmbar no mapa e nas barras, correspondência com a legenda, retirada do contorno e verificação de erros JavaScript nas duas larguras. |

O Work 5 também executou localmente a cópia pública com os seis insumos conferidos por SHA-256 e reproduziu os dados e as especificações dos 12 painéis da revisão aprovada. As instruções de aquisição e execução estão no [README](../../README.md).

## Contraprovas independentes do organizador

O organizador examinou os registros e as capturas dos ensaios. Para as contraprovas, usou o notebook acadêmico salvo, os seis insumos conferidos pelo manifesto e os resultados canônicos do projeto.

| Objeto | Resultado da contraprova |
| --- | --- |
| Integridade | O SHA-256 do notebook acadêmico coincidiu com o da entrega. O arquivo passou na validação de formato e as 15 células Python passaram na análise sintática. Havia 12 painéis HTML salvos e nenhuma saída de erro. O notebook público tinha o mesmo conteúdo Git da cópia de reprodução no histórico arquivado. |
| Associações institucionais | Nos 28 pares de indicadores, todos os tamanhos de amostra coincidiram. O maior erro absoluto no coeficiente de Spearman foi 1,11 × 10⁻¹⁶. |
| Destaques | Os cortes de 85 pontos, 90 pontos, 95 pontos e percentil 90 reproduziram, respectivamente, 417, 328, 214 e 436 instituições distintas. As oito contagens por indicador também coincidiram no corte de 90 pontos. |
| Associações territoriais | Os 221 coeficientes e os 221 tamanhos de amostra recalculados a partir dos pontos coincidiram com o painel. Frente à auditoria canônica do Work 4, a maior diferença absoluta foi inferior a 10⁻¹⁶. |
| Ajustes por contexto | Nos mesmos 66 territórios, a associação entre matemática no PISA e citações por docente passou de 0,756 para 0,188 após o ajuste pelo IDH. Nos 90 territórios com os dois indicadores de defesa, PIB e população, a associação entre gasto militar absoluto e número de classificadas passou de 0,756 para 0,050 após o ajuste por PIB e população. O gasto como parcela do PIB teve associação bruta de −0,032 nesse recorte. |
| Distribuições | Os 109 resumos e os 1.090 intervalos de histograma conferiram, incluindo quartis, bigodes, contagens e soma dos percentuais. |
| Simulador | O núcleo JavaScript extraído do painel foi executado em Node e comparado com uma implementação independente em Python/SciPy. Para 1.303 instituições e 15 vetores válidos, os 19.545 índices e os 19.545 postos coincidiram. Com todos os pesos iguais a zero, o cálculo retornou `null`. A contraprova também confirmou os empates na fronteira do Top 100. |

## Alcance do aceite

O Colab acadêmico conservava a execução salva das 15 células. O organizador inspecionou esse arquivo e as evidências de navegador do executor. A repetição independente dos gestos em um Colab autenticado e a execução com a conta do professor continuam pendentes. Antes da entrega acadêmica, cabe conferir o acesso do avaliador aos seis insumos e revisar as permissões de leitura e edição com o proprietário.

A publicação autorizada abrange o notebook de reprodução com texto e código. O acervo acadêmico contém saídas com dados incorporados. Para divulgar extratos, classificações derivadas, saídas ou capturas, é preciso verificar os termos dos respectivos titulares e obter as permissões aplicáveis. O parecer registrou a licença CC BY-NC-ND 4.0 indicada pela QS e a ausência de comprovação de uma licença própria da cópia no Kaggle. [Condições publicadas pela QS](https://www.topuniversities.com/data-copyright).
