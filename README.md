<div align="center">

<img src="logo.svg" width="68" alt="Logo do bsystem's">

# bsystem's · estúdio gratuito de sites

**Crie, personalize e publique sua presença digital com autonomia.**

[![Modelos](https://img.shields.io/badge/modelos-376-a6e85e?style=for-the-badge)](#modelos)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-17201b?style=for-the-badge)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/site-GitHub_Pages-17201b?style=for-the-badge)](https://brunnojob.github.io/source-coppy/)
[![Validar e publicar](https://github.com/brunnojob/source-coppy/actions/workflows/pages.yml/badge.svg)](https://github.com/brunnojob/source-coppy/actions/workflows/pages.yml)

[**Abrir o estúdio**](https://brunnojob.github.io/source-coppy/) · [**Gestão de negócios**](https://brunnojob.github.io/source-coppy/operations.html)

</div>

![Prévia do editor multipágina](docs/editor-preview.jpg)

## O projeto

Um construtor visual gratuito para brasileiros: escolha um dos **376 modelos**, edite textos e imagens, organize seções e páginas e exporte HTML ou um projeto multipágina em ZIP. O editor roda no GitHub Pages, sem cadastro e sem servidor obrigatório. Os dados locais do projeto ficam no navegador; exporte o JSON para backup editável.

Use **Montar meu site** para gerar um projeto editável a partir do tipo de negócio, objetivo, contato, estilo e cor. O estúdio oferece os temas Claro, Fosco e Dark.

## Ferramentas gratuitas

- Visualização real dos modelos em telas de computador, tablet e celular.
- Editor de páginas com duplicação, reordenação, blocos de texto, galeria e chamadas para ação.
- Ajuste de identidade: cores, tipografia, título, texto, imagem de capa, descrição para buscadores, e-mail e WhatsApp.
- Upload de PNG, JPEG e WebP de até 5 MB, com redimensionamento e incorporação no HTML exportado.
- Projetos salvos localmente; importação e exportação de JSON; HTML individual e ZIP multipágina.
- Ferramentas de contagem de palavras, contraste de cores e criação de endereços amigáveis.
- Painel de gestão opcional para clientes, tarefas, estoque e caixa, conectado a uma API própria hospedada por você.

A gestão com usuários e dados compartilhados exige o backend Python/Docker e hospedagem separada. O exemplo de PDV registra vendas no navegador; não cobra, emite nota fiscal ou valida pagamentos.

## Contato por WhatsApp e e-mail

Em **Montar meu site**, informe um número brasileiro com DDD, um e-mail comercial ou ambos. O WhatsApp aceita números com ou sem +55. O objetivo escolhido sugere uma mensagem que você pode editar ou apagar. O link abre a conversa em `wa.me` e o visitante decide se envia a mensagem. Pedidos de agendamento precisam de confirmação do negócio.

Em **Contato da página**, você pode alterar os dados de cada página. Com os dois canais ativos, os botões principais abrem o WhatsApp e a seção de contato também oferece e-mail. Um modelo aberto pela biblioteca começa sem destinatário. Se deixar os dois campos vazios, a página sai sem botões de contato. Confira os dados antes de publicar, pois eles ficam públicos no HTML.

Se você já publicou um site com uma versão anterior, revise o contato e exporte e publique os arquivos novamente para aplicar a correção do destinatário.

## Editor no celular

Use **Editar** para ajustar conteúdo, páginas e contato. Toque em **Prévia** para conferir o site e em **Exportar** para baixar o ZIP completo, salvar ou copiar o HTML da página atual ou fazer backup em JSON. Para continuar a edição em outro dispositivo, importe o JSON.

## Modelos

| Coleção | Quantidade | Exemplos |
| --- | ---: | --- |
| Sites | 104 | Barbearia, café, clínica, academia, arquitetura, fotografia |
| Landing pages | 104 | Curso, produto, evento, lançamento, imóvel, newsletter |
| Bases SaaS | 104 | CRM, análises, agenda, suporte, projetos, estoque |
| Caixa local | 64 | Café, moda, pet shop, floricultura, livraria |
| **Total** | **376** | **47 nichos com oito composições cada** |

Os modelos combinam composições editoriais, imagens, conteúdo, cores, silhuetas e seções por nicho e categoria. Cada modelo tem uma combinação própria de capa e sequência de blocos. Cada projeto continua personalizável. As bases SaaS e de caixa são demonstrações locais; sistemas completos requerem implementação adicional.

## Executar localmente

```bash
npm ci --ignore-scripts
npm test
python -m venv .venv
source .venv/bin/activate
pip install -r server/requirements.txt -r server/requirements-test.txt
python -m unittest discover -s tests -p 'test_*.py' -v
python -m http.server 8000
```

Abra `http://localhost:8000/`. No Windows, ative o ambiente com `.venv\\Scripts\\activate`. Para executar a API, consulte [a documentação de hospedagem](docs/SELF_HOSTING.md).

## Publicação

O workflow [pages.yml](.github/workflows/pages.yml) executa os testes JavaScript e Python a cada push e pull request. No `main`, publica os arquivos estáticos no GitHub Pages somente após a validação. Em **Settings → Pages**, selecione **GitHub Actions** como origem de implantação.

## Contribuir

Issues e pull requests são bem-vindos. Inclua uma descrição do problema, passos de reprodução e imagens quando alterar um layout. Mantenha os modelos utilizáveis em telas pequenas e sem dependência obrigatória de serviços pagos.

## Licença

[MIT](LICENSE). O editor e os modelos são gratuitos; o preço de R$ 250 refere-se somente ao serviço profissional opcional.

## Serviço opcional

O serviço opcional de **R$ 250** cobre criação de site, landing page e divulgação. O pagamento é feito pelo [link do Mercado Pago](https://mpago.la/1iN25Xz). A confirmação ocorre na conta do vendedor, que entra em contato com o comprador após a aprovação. O site estático não processa pagamentos nem libera recursos automaticamente.

## Textos com Gemini

No formulário de criação, selecione o ramo ou escolha “Outro ramo” em sites e landing pages. A sugestão é opcional e só substitui o título e a descrição após confirmação. Apenas ramo, objetivo e descrição vão ao Google. O editor funciona sem a API.

Para desenvolvimento, disponibilize a variável de ambiente `GeminiAPIKey` no servidor e execute `.venv/bin/uvicorn server.app:app --host 127.0.0.1 --port 9000` junto do frontend local na porta 8000. O servidor precisa de acesso HTTPS a `generativelanguage.googleapis.com`. Nunca coloque a chave no HTML ou no GitHub Pages.

Para produção, hospede a API com a variável secreta no servidor. Encaminhe `POST /studio/suggest` na mesma origem do site ou configure a variável pública de repositório `STUDIO_API_ORIGIN` com a origem HTTPS da API e execute o fluxo do Pages. Inclua a origem do site em `BS_CORS_ORIGINS`. O endpoint é público. Configure cotas no Google e limites no proxy antes de abrir o acesso. O limite local de quatro pedidos por IP e vinte no total por minuto vale por processo.

### GitHub Pages com Cloudflare Workers

O Worker em `worker/` atende apenas o assistente. A gestão empresarial continua dependendo da API Python. A publicação do Pages copia somente os arquivos públicos.

1. Em um terminal com Node 22 ou superior e acesso à sua conta Cloudflare, entre na pasta do Worker e execute os comandos abaixo. Autorize o Wrangler no navegador. Se solicitado, escolha um subdomínio workers.dev.

   ```sh
   cd worker
   npx wrangler@4.176.2 login
   npx wrangler@4.176.2 deploy
   npx wrangler@4.176.2 secret put GeminiAPIKey
   ```

2. Cole a chave somente no prompt protegido do último comando. O segredo do Codex não é transferido para o Cloudflare. Para atualizar o código, repita apenas o deploy. Confira se o modelo configurado em `wrangler.jsonc` está disponível na sua conta Google.
3. Em GitHub → Settings → Secrets and variables → Actions → Variables, crie `STUDIO_API_ORIGIN` com a URL HTTPS exibida pelo deploy, por exemplo `https://bsystems-studio.seu-subdominio.workers.dev`, sem caminho. Com as mudanças em main, execute Actions → Validate and deploy Pages → Run workflow. Se usar domínio próprio, ajuste `SITE_ORIGIN` em `worker/wrangler.jsonc` para a origem exata do site, sem caminho nem barra final, e publique o Worker de novo.
4. Abra o formulário no Pages, escolha um ramo e clique em **Sugerir textos com Gemini**. Verifique se a sugestão aparece e se o texto só muda após clicar em **Usar estes textos**.

O Worker limita pedidos por minuto a quatro por IP e vinte por localização da rede Cloudflare. Esses limites são aproximados. CORS restringe navegadores, mas a API é pública. Configure cotas no projeto do Google antes de divulgar o site. O plano e o modelo escolhidos podem gerar custos.
