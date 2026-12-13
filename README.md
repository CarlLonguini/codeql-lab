# CodeQL Lab

Projeto de estudo em português para entender como o CodeQL analisa código JavaScript no GitHub. O exemplo só normaliza códigos fictícios de seis dígitos: mantém os zeros à esquerda, remove espaços e rejeita entradas inválidas. Não há credenciais, dados reais nem dependências externas de execução.

## Como testar no seu computador

Com Node.js 22 ou superior, execute `node --test` na raiz do repositório.

## Como acompanhar o CodeQL

- Em **Actions → CodeQL**, veja se a análise rodou ou execute manualmente com **Run workflow**.
- Em **Security and quality → Code scanning**, consulte os alertas, caso apareçam.
- A análise roda em pushes e pull requests para `main`. Não implanta o projeto nem precisa de chave de API.
- Uma execução concluída não garante que o projeto esteja livre de falhas. O CodeQL complementa os testes e a revisão de código.

[Documentação oficial do CodeQL](https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-code-scanning)
