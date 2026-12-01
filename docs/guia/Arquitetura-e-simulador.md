# Arquitetura técnica e interatividade

A carga confere o SHA-256 dos seis arquivos, preserva a precisão na leitura dos CSVs e combina as tabelas pela chave territorial. Python prepara medidas, coortes e especificações Vega-Altair. Os painéis renderizam em quadros independentes com Vega, Vega-Lite e vega-embed. JavaScript liga os controles à visualização e permite experimentar os pesos na sessão do leitor.

Na comparação institucional, a região e o piso de pontuação são filtros simultâneos. A seleção retangular na dispersão atualiza as barras por faixa. Nos territórios, a escolha de um par coordena a matriz e a dispersão. Nas distribuições, o histograma detalha o grupo do boxplot e usa as notas válidas como denominador.

## Simulador

O leitor distribui importância entre oito dimensões, de 0 a 100 em passos de 0,5. O simulador normaliza os valores pela soma. Se todos forem zero, suspende o cálculo. Um peso efetivo de 20% multiplica a pontuação da dimensão por 0,20. A soma das oito contribuições produz o índice experimental da instituição.

A ordenação é global sobre os 1.303 perfis completos. Produtos inteiros preservam os empates antes da conversão em índices. Duas universidades empatadas recebem o mesmo posto e, quando o empate atravessa a fronteira do centésimo, o grupo pode conter mais de cem instituições. A busca e a seleção de duas universidades ocorrem depois do cálculo dos postos.

[Código do núcleo de ponderação](https://github.com/edinaldormj/ivi-ppgcc-tp3-qs2023/blob/4d2cd26fdecdfe3539d94a886e2d490e4964e973/src/ponderacoes.js) · [Contraprovas do simulador](https://github.com/edinaldormj/ivi-ppgcc-tp3-qs2023/blob/ced357873b7dd72c57e8c77fe8984337417c31d5/docs/work5/validacao.md)
