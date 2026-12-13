# CodeQL Lab

Um projeto de estudo em português para aprender a acompanhar testes e análise de segurança no GitHub. O exemplo normaliza códigos fictícios de seis dígitos: `" 000123 "` vira `"000123"` e `"ABC123"` é rejeitado. Não usa dados reais, chaves de API nem dependências externas de execução.

## Testar no computador

Com Node.js 22 ou 24, rode `node --test` na raiz. Os testes conferem zeros à esquerda, formatos inválidos e valores que não são texto.

## O que acontece num pull request

| Verificação | O que ela responde | Onde ver |
| --- | --- | --- |
| **Testes** | O exemplo continua funcionando no Node.js 22 e 24? | Actions → Testes |
| **CodeQL** | O código contém padrões que merecem revisão de segurança? | Security and quality → Code scanning |

Os dois workflows rodam em pushes e PRs para `main`. O CodeQL também roda na branch padrão às terças, às 09:23 UTC (06:23 em Brasília), e pode ser disparado manualmente pela aba **Actions**. A análise usa `security-extended`, um conjunto mais amplo de verificações; alguns alertas extras podem exigir triagem. Nenhum workflow faz deploy.

## Como ler um resultado

1. Em **Actions**, abra a execução e confirme que a etapa **Executar análise** terminou.
2. Em **Security and quality → Code scanning**, se houver alerta, leia a regra, a severidade e o trecho apontado. Use o fluxo de dados, quando disponível, para entender o caminho até o trecho.
3. Se confirmar um problema, faça a correção numa branch, adicione um teste de regressão e compare as verificações no PR. Documente o motivo se o alerta não se aplicar.

Uma execução verde indica que a ferramenta rodou. Não prova que não existem alertas ou falhas. [Documentação do CodeQL](https://docs.github.com/en/code-security/reference/code-scanning/workflow-configuration-options#non-default-queries)
