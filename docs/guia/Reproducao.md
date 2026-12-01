# Guia de reprodução da versão 1.1

1. Obtenha do responsável pelo projeto ou pela disciplina uma cópia autorizada dos seis insumos da edição usada. Preserve os bytes originais, inclusive a codificação do arquivo cartográfico. O manifesto com os seis SHA-256 integra a célula de carga do [notebook público](https://github.com/edinaldormj/ivi-ppgcc-tp3-qs2023/blob/4d2cd26fdecdfe3539d94a886e2d490e4964e973/notebooks/reportagem.ipynb).
2. Abra uma cópia do caderno no Google Colab. No painel **Arquivos**, crie `inputs/` no diretório de trabalho da sessão e envie os arquivos abaixo. Em Jupyter local, use o mesmo diretório relativo ao kernel. Outra opção é definir `TP3_DADOS` antes da célula de carga, por exemplo, com `%env TP3_DADOS=/caminho/para/insumos`.
3. Use um kernel Python com pandas, NumPy, SciPy e IPython. A primeira célula confere e instala **Altair 5.5.0** se necessário. Em um ambiente Jupyter próprio, instale as dependências no kernel escolhido com `%pip install pandas numpy scipy ipython altair==5.5.0`. Esse comando prepara as dependências diretas; as versões transientes do Colab podem variar.
4. Escolha **Ambiente de execução → Executar tudo**. A carga para se uma assinatura divergir. Solicite a fotografia correta do insumo indicado. A renderização usa Vega 5.30.0, Vega-Lite 5.20.1 e vega-embed 6.26.0 pelo jsDelivr. Se o cálculo terminar e o quadro permanecer em branco, confira o acesso do navegador ao CDN.
5. Confira os 12 painéis. Localize a UFPA pelo nome, compare dois perfis, selecione uma região e desenhe uma escova na dispersão. No simulador, altere um peso, confira os pesos efetivos e restaure a referência. A contraprova com a conta do avaliador permanece pendente.

| Arquivo esperado | Função |
| --- | --- |
| `universidades_qs_2023.csv` | Postos, faixas e indicadores institucionais |
| `mapa_geografico.csv` | Chaves e grupos territoriais |
| `geo.txt` | Geometria cartográfica preparada para a reportagem |
| `contexto_paises.csv` | Variáveis externas por território |
| `metricas_qs_paises.csv` | Medidas agregadas do ranking |
| `nobel_paises.csv` | Indicadores territoriais relativos ao Nobel |

Execute sobre uma cópia de trabalho. Uma cópia salva após a execução pode conter dados nos painéis HTML. Antes de compartilhar o resultado, consulte as [condições de uso](Fontes-e-direitos.md).
