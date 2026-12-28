<div align="center">

# Giro Seda

**Marketplace de economia circular para resíduos e subprodutos da sericicultura**

<p>
  <img src="https://img.shields.io/badge/2%C2%BA_Lugar-Hackathon_InovaAgro-d4a843?style=for-the-badge" alt="2º Lugar no Hackathon InovaAgro" />
  <img src="https://img.shields.io/badge/Expoing%C3%A1_%2F_SRM-Maio_2026-161b22?style=for-the-badge" alt="Expoingá Sociedade Rural de Maringá Maio 2026" />
  <img src="https://img.shields.io/badge/Economia_Circular-Agrotech-4c566a?style=for-the-badge" alt="Economia Circular e Agrotech" />
  <img src="https://img.shields.io/badge/Case-Produto_%26_Documenta%C3%A7%C3%A3o-30363d?style=for-the-badge" alt="Case de Produto e Documentação" />
</p>

</div>

---

## Contexto

O **Giro Seda** foi concebido durante o **Hackathon InovaAgro** (realizado na **Expoingá / Sociedade Rural de Maringá**, em **maio de 2026**), conquistando o **2º lugar**.

Este repositório reúne a visão de produto, arquitetura de solução e documentação técnica do case — funcionando como portfólio de concepção, modelagem de dados e regras de negócio.

---

## O Problema

Na cadeia produtiva da **sericicultura**, diversos resíduos e subprodutos com potencial de reaproveitamento acabam **subaproveitados ou descartados** por falta de:

- **Visibilidade de oferta e demanda** entre produtores rurais e indústrias/compradores;
- **Padronização de informações** sobre tipo, volume, disponibilidade e origem dos subprodutos;
- **Um canal centralizado e confiável** para negociação e acompanhamento das transações.

---

## A Solução

O **Giro Seda** propõe um **marketplace B2B focado em economia circular**, conectando produtores da sericicultura a empresas e indústrias interessadas em reaproveitar esses insumos.

Ao estruturar o fluxo ponta a ponta — da oferta à rastreabilidade da transação —, a plataforma:

- Reduz o desperdício na cadeia da seda;
- Gera uma nova fonte de receita e valorização para o produtor;
- Facilita o acesso de indústrias a matéria-prima reaproveitável com histórico de origem.

---

## Principais Funcionalidades

| Módulo | Descrição |
| :--- | :--- |
| **Cadastro e Oferta de Subprodutos** | Registro estruturado pelo produtor com categoria, volume estimado, condições, janela de disponibilidade e região. |
| **Busca e Conexão** | Filtros por tipo de subproduto, quantidade e localização para aproximar produtores e compradores/indústrias. |
| **Rastreabilidade e Transações** | Registro das etapas da negociação e histórico de origem/destino, garantindo transparência do início ao fim. |

---

## Arquitetura & Fluxo da Plataforma

<p align="center">
  <img src="./docs/arquitetura.svg" alt="Diagrama de arquitetura e fluxo da plataforma Giro Seda" width="100%" />
</p>

> A especificação detalhada de dores, personas, requisitos funcionais/não funcionais e regras de negócio está disponível em [`docs/requisitos.md`](./docs/requisitos.md).

---

## Telas, Protótipo & Materiais

Os artefatos visuais e a apresentação do hackathon podem ser adicionados diretamente nas pastas `assets/` e `docs/` e exibidos aqui:

- **Pitch Deck:** [`docs/pitch-deck.pdf`](./docs/pitch-deck.pdf) *(aguardando upload)*
- **Protótipo (Home):** `assets/prototipo-home.png` *(aguardando upload)*
- **Premiação InovaAgro:** `assets/premiacao-inovaagro.jpg` *(aguardando upload)*

<!--
Assim que subir as imagens e o PDF, descomente o bloco abaixo e remova a lista acima:

<p align="center">
  <img src="./assets/prototipo-home.png" alt="Protótipo da tela inicial do Giro Seda" width="48%" />
  <img src="./assets/premiacao-inovaagro.jpg" alt="Equipe Giro Seda na premiação do 2º lugar no Hackathon InovaAgro" width="48%" />
</p>

- **Pitch Deck completo:** [Abrir apresentação (PDF)](./docs/pitch-deck.pdf)
-->

---

## Minha Atuação

Atuação focada na construção do case de produto e solução durante o hackathon:

- Concepção do produto e definição da proposta de valor;
- Modelagem da solução, fluxo principal e regras de negócio;
- Estruturação da documentação técnica e apoio na apresentação (*pitch*).

> *Ajuste os tópicos acima conforme os detalhes específicos da sua contribuição.*

---

## Equipe e Créditos

Projeto desenvolvido em equipe no **Hackathon InovaAgro — Expoingá / Sociedade Rural de Maringá (maio/2026)**, premiado com o **2º lugar**:

- **Gabriela Marotti** ([@gabiimarotti](https://github.com/gabiimarotti))
- **Amanda Rodrigues Neves**
- **Maria Eduarda**
- **Lorena**
- **Julia Oliveira**
- **Julia Yumi**

---

## Estrutura do Repositório

```text
giro-seda/
├── README.md
├── docs/
│   ├── README.md               # Guia de anexos da documentação
│   ├── arquitetura.svg         # Diagrama de fluxo da plataforma
│   ├── requisitos.md           # Dores, personas, requisitos e regras de negócio
│   └── pitch-deck.pdf          # (Adicionar) Apresentação usada no Hackathon
└── assets/
    ├── prototipo-home.png      # (Adicionar) Prints do protótipo (Figma/telas)
    └── premiacao-inovaagro.jpg # (Adicionar) Foto da equipe / 2º lugar
```

---

## Próximos Passos (Roadmap Sugerido)

- [ ] Adicionar `docs/pitch-deck.pdf`, `assets/prototipo-home.png` e `assets/premiacao-inovaagro.jpg`.
- [ ] Modelar o esquema relacional do banco de dados (produtores, compradores, lotes/subprodutos e transações).
- [ ] Desenvolver protótipo funcional da API backend para cadastro, busca e rastreabilidade de lotes.
