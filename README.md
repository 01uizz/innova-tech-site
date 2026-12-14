# Innova Tech — Site da Empresa

Site institucional fictício criado para o trabalho escolar **"Missão Empresarial — Equipe 3 — Operação: Produto Sob Suspeita"**.

## Razão de existir

A missão coloca a equipe como diretoria da **Innova Tech**, uma empresa de eletrônicos cujo dispositivo SmartHome vendeu milhares de unidades e depois passou a receber reclamações de superaquecimento e de aparelhos que pararam de funcionar, com vídeos negativos nas redes sociais e questionamentos da imprensa sobre os testes pré-lançamento.

Em vez de entregar apenas slides, a equipe criou o **site real da empresa** — como uma empresa de verdade teria — e, dentro dele, a área com todas as entregas obrigatórias do trabalho. Assim, na apresentação e na coletiva de imprensa simulada, é possível navegar pelo site, mostrar a nota oficial publicada, responder às perguntas difíceis e apresentar o plano de recuperação, exatamente como uma diretoria faria numa crise real.

Este repositório também serve como **registro público de autoria e data de criação** do projeto.

## O que o site contém

**Site da empresa (público):**
- Página inicial inspirada no design da Apple (UI/UX limpa, tipografia forte, animações suaves ao rolar, responsivo)
- Loja/produtos (SmartHome, Innova Sense, Innova Light e aplicativo) com fotografias reais ilustrativas
- Serviços, planos de suporte, FAQ e contato
- **Central do cliente**: retratação pública, orientação de segurança, passo a passo de troca/reembolso e perguntas frequentes do público
- Política de troca/reembolso firme: direito a troca ou reembolso somente após análise técnica confirmar defeito de fabricação da empresa, dentro do prazo da garantia

**Área de Transparência (entregas do trabalho):**
1. Identidade da empresa (missão, visão e valores)
2. Plano de gerenciamento da crise (respostas às 7 perguntas da missão)
3. Nota oficial aos consumidores
4. Pronunciamento do porta-voz (até 3 minutos, com teleprompter e cronômetro)
5. Plano de recuperação com 3 medidas
6. Cinco perguntas difíceis da imprensa, com respostas preparadas

## Conformidade e boas práticas

O site segue uma lista de 19 regras de conformidade para sites criados com IA não gerarem problema jurídico, incluindo: política de privacidade, termos de uso, política de cookies com banner funcional, política de troca/reembolso, consentimento explícito nos formulários, coleta mínima de dados, nenhum rastreamento ou embed de terceiros, acessibilidade (contraste, textos alternativos, navegação por teclado), nenhum depoimento falso, dados de identificação da empresa, imagens livres de direitos com crédito, e referência à LGPD e ao Código de Defesa do Consumidor.

## Tecnologia e estrutura do código

O código-fonte completo do site está neste repositório, organizado em arquivos separados e legíveis:

```
innova-tech-site/
├── index.html          # Estrutura e conteúdo de todas as páginas/seções
├── css/
│   └── style.css       # Estilos: layout estilo Apple, responsividade e animações
├── js/
│   └── script.js       # Interações: abas de navegação, banner de cookies,
│                       # teleprompter do pronunciamento, FAQ e formulários
├── assets/             # Fotografias ilustrativas (Pexels/Unsplash, com crédito)
│   ├── hero-casa-inteligente.jpg
│   ├── produto-smarthome.jpg
│   ├── produto-innova-sense.jpg
│   ├── produto-innova-light.jpg
│   ├── produto-aplicativo.jpg
│   ├── servicos-dispositivos.jpg
│   ├── central-do-cliente-suporte.jpg
│   └── sobre-equipe.jpg
└── README.md           # Este arquivo: razão, conteúdo e autoria do projeto
```

- HTML, CSS e JavaScript simples, sem framework e sem dependências externas de rastreamento
- Responsivo para projeção, desktop e celular, com barra de abas de navegação visível também no mobile
- Para rodar localmente, basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor estático
- Deploy publicado na Vercel a partir deste repositório: https://innova-tech-site.vercel.app

## Autoria

- **Autor:** Luiz Henrique Santos da Silva
- **Equipe:** Equipe 3
- **Data de criação:** 14 de dezembro de 2026
- **Natureza:** trabalho escolar — a Innova Tech, seus produtos, CNPJ, endereço e dados exibidos são fictícios; as fotografias são ilustrativas, de bancos gratuitos (Pexels/Unsplash), com crédito no site.
