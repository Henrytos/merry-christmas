# merry-christmas

## Publicacao

O arquivo `netlify.toml` configura a pasta `arvore-keyla/` como site estatico, sem etapa de build.

### Ativar deploy automatico

1. No painel da [Netlify](https://app.netlify.com/), escolha **Add new project > Import an existing project**.
2. Conecte o GitHub e autorize o acesso ao repositorio privado `Henrytos/merry-christmas`.
3. Selecione a branch `main` e publique.

Depois de conectar o repositorio, cada push na `main` gera uma nova publicacao de producao. A Netlify fornece um endereco publico `*.netlify.app`.

O codigo-fonte pode continuar privado, mas os arquivos publicados (HTML, CSS e JavaScript) ficam publicos.
