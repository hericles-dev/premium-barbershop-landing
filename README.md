# Barbearia Ambar

Landing page premium para uma barbearia de alto padrão, desenvolvida com foco em performance, responsividade, acessibilidade e experiência visual refinada.

O projeto apresenta uma identidade elegante para a **Barbearia Ambar**, combinando estética minimalista, contraste marcante, microinterações suaves e uma estrutura leve, sem frameworks ou dependências externas.

## Demonstração

Acesse a versão publicada no GitHub Pages:

[https://hericles-dev.github.io/premium-barbershop-landing/](https://hericles-dev.github.io/premium-barbershop-landing/)

## Preview

![Preview](assets/preview.png)

## Tecnologias

- HTML5 semântico
- CSS3 moderno
- JavaScript puro
- SVG otimizado para assets visuais leves
- GitHub Actions
- GitHub Pages

## Recursos Implementados

- Hero premium com imagem de fundo, overlay escuro e iluminação dourada discreta
- Animações suaves baseadas em `transform` e `opacity`
- CTA principal em destaque e CTA secundário contornado
- Indicador de rolagem na primeira dobra
- Navbar transparente com alteração ao scroll
- Indicador de seção ativa na navegação
- Layout responsivo com foco em mobile
- Cards de serviços com número, ícone, descrição, duração e preço
- Seção institucional sobre a barbearia
- Galeria com lazy loading e lightbox leve
- Comparativo antes/depois com slider touch-friendly
- Depoimentos com foto, nome, estrelas e comentário
- Timeline do processo de atendimento
- Área para clube de assinatura
- Estatísticas com animação de contador
- CTA final de conversão
- Footer com endereço, horário, telefone, WhatsApp, Instagram e mapa local estilizado
- Botão flutuante de WhatsApp
- Botão voltar ao topo
- Loading inicial discreto
- Deploy automático via GitHub Actions

## Execução Local

Clone o repositório:

```bash
git clone https://github.com/hericles-dev/premium-barbershop-landing.git
cd premium-barbershop-landing
```

Abra o arquivo `index.html` diretamente no navegador.

Se preferir, sirva o projeto com qualquer servidor HTTP local de sua escolha, como Live Server, Vite Preview ou outra ferramenta equivalente.

## Estrutura do Projeto

```text
.
├── .github/
│   └── workflows/
│       └── pages.yml
├── assets/
│   ├── after.svg
│   ├── avatar-1.svg
│   ├── avatar-2.svg
│   ├── avatar-3.svg
│   ├── barbeiro.svg
│   ├── before.svg
│   ├── gallery-ambiente.svg
│   ├── gallery-barba.svg
│   ├── gallery-corte.svg
│   ├── gallery-detalhes.svg
│   ├── hero-premium.svg
│   ├── mapa.svg
│   └── preview.png
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Deploy

O deploy é realizado automaticamente pelo GitHub Actions e publicado no GitHub Pages.

Workflow responsável:

```text
.github/workflows/pages.yml
```

## Performance e Acessibilidade

O projeto foi estruturado para permanecer leve e amigável ao Lighthouse:

- Sem frameworks
- Sem bibliotecas externas
- Assets locais e otimizados
- JavaScript mínimo
- Imagens com dimensões declaradas
- Lazy loading em imagens secundárias
- HTML semântico
- Labels acessíveis em botões e links
- Suporte a `prefers-reduced-motion`
- Animações aceleradas por GPU

## Personalização

Antes de usar em produção, atualize:

- Número do WhatsApp
- Telefone
- Instagram
- Endereço
- Textos institucionais
- Valores dos serviços
- Dados reais dos depoimentos

## Licença

Este projeto está sob a licença MIT.
