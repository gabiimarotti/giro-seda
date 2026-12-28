<div align="center">

# Giro Seda

**Marketplace B2B de economia circular para resíduos e subprodutos da sericicultura**

<p>
  <img src="https://img.shields.io/badge/2%C2%BA_Lugar-Hackathon_InovaAgro-d4a843?style=for-the-badge" alt="2º Lugar no Hackathon InovaAgro" />
  <img src="https://img.shields.io/badge/Expoing%C3%A1_%2F_SRM-Maio_2026-161b22?style=for-the-badge" alt="Expoingá Sociedade Rural de Maringá Maio 2026" />
  <img src="https://img.shields.io/badge/Economia_Circular-Agrotech-4c566a?style=for-the-badge" alt="Economia Circular e Agrotech" />
  <img src="https://img.shields.io/badge/Case-Produto_%26_Documenta%C3%A7%C3%A3o-30363d?style=for-the-badge" alt="Case de Produto e Documentação" />
</p>

</div>

---

## Contexto

O **Giro Seda** nasceu durante **48 horas de imersão** nos dias **11, 12 e 13 de maio de 2026** no **Hackathon InovaAgro** (**Expoingá 2026 / Sociedade Rural de Maringá**), conquistando o **2º lugar**.

Este repositório reúne a documentação completa do projeto: fundamentação técnica e de mercado, requisitos e descoberta de produto, arquitetura de software e fluxo de dados, protótipos visuais (produtor e comprador), roteiro de pitch e mockup interativo.

---

## O Problema

O Paraná concentra **86% da produção nacional de seda**, com **mais de 2.100 produtores rurais** em agricultura familiar integrada e grandes fiações centralizadoras. Embora a cadeia produza em ambiente **100% livre de agrotóxicos**, grande parte de seus subprodutos biológicos acaba descartada ou subutilizada por dois gargalos críticos:

- **Urgência biológica de degradação:** subprodutos como a **crisálida úmida** sofrem decomposição e fermentação poucas horas após o cozimento dos casulos, gerando odores, vetores e passivo sanitário.
- **Paralisia burocrática e risco ambiental:** a legislação exige rastreabilidade e Plano de Gerenciamento de Resíduos Sólidos (**PGRS**). A complexidade documental e o receio de multas afastam produtores e fiações da venda formal.

---

## A Solução

O **Giro Seda** é um **marketplace B2B 100% digital e *asset-light*** que conecta geradores (produtores familiares e fiações) a indústrias compradoras, unindo **comercialização de biomassa** e **pré-preenchimento automatizado do PGRS** no mesmo fluxo:

| Subproduto | Destino Agroindustrial |
| :--- | :--- |
| **Crisálida (Pupa)** *(até 70% de proteína)* | Nutrição animal (*Pet Food* premium e piscicultura) |
| **Cama do Bicho-da-Seda** *(rico em N e K)* | Biofertilizantes orgânicos e compostagem avançada |
| **Galhadas de Amoreira** *(biomassa lignocelulósica)* | Estruturante de solo ou geração de energia limpa |

### Diferenciais & Modelo Operacional
- **Modelo logístico FOB (*Free On Board*):** retirada, frete e carregamento sob responsabilidade da indústria compradora (zero frota ou estoque próprio).
- **Compliance preventivo (KYB):** validação de CNPJ, CNAE e Licença Ambiental antes da compra.
- **Rastreabilidade e antifraude:** foto obrigatória pela câmera nativa com **GPS e *timestamp***, bloqueando uploads da galeria.
- **Segurança financeira (*escrow*):** pagamento retido em custódia e liberado após confirmação bilateral da retirada.
- **Validação legal:** PGRS pré-preenchido automaticamente e auditado por engenheiro ambiental homologado com emissão de **ART**.
- **Monetização:** **Take Rate** transacional sobre cada lote negociado (sem mensalidade).

### Contexto de Mercado (Bioinsumos — Base 2025)
- **R$ 6,2 bilhões** em vendas consolidadas no Brasil
- **+28%** de crescimento real anual
- **194 milhões de hectares** tratados com soluções biológicas
- *Fonte: Croplife Brasil / Canal Rural (detalhado na [Documentação Oficial v5.0](./docs/fundamentacao-tecnica-e-mercado.pdf)).*

---

## Arquitetura de Software e Fluxo de Dados

<p align="center">
  <img src="./docs/arquitetura.jpg" alt="Diagrama de arquitetura de software e fluxo de dados do Giro Seda" width="100%" />
</p>

> Fluxo completo cobrindo **App Mobile do Gerador**, **Portal do Comprador B2B**, **Painel do Engenheiro Ambiental**, **KYB & Antifraude**, **Motor de Lotes**, **Motor de PGRS**, **Escrow**, **SLA FOB** e integrações externas.

---

## Protótipos

### Visão do Comprador (Bolsa de Subprodutos)
<p align="center">
  <img src="./assets/prototipo-comprador.jpg" alt="Protótipo da visão do comprador: Marketplace, Detalhes do Lote e Compra Concluída com PGRS" width="100%" />
</p>
<p align="center">
  <sub>Vitrine de lotes disponíveis → Detalhes com foto verificada, peso, frete FOB e PGRS incluso → Compra concluída com custódia (escrow) e documento emitido.</sub>
</p>

### Visão do Produtor (Painel do Gerador)
<p align="center">
  <img src="./assets/prototipo-produtor.jpg" alt="Protótipo da visão do produtor: Painel, Cadastrar Lote e Confirmação de Retirada Física" width="100%" />
</p>
<p align="center">
  <sub>Receita acumulada no mês → Cadastro enxuto com foto tirada no local (GPS) → Acompanhamento da coleta FOB e confirmação bilateral de retirada.</sub>
</p>

> O mockup interativo de demonstração em React (com simulação de vitrine, detalhes e geração de PGRS) está disponível em [`prototype/GiroSedaMockup.jsx`](./prototype/GiroSedaMockup.jsx).

---

## Documentação Completa

| Documento | Descrição |
| :--- | :--- |
| [**Fundamentação Técnica e Mercado (PDF)**](./docs/fundamentacao-tecnica-e-mercado.pdf) | Documentação Oficial v5.0: diagnóstico do problema, portfólio de subprodutos, indicadores de mercado (Base 2025), go-to-market, compliance, antifraude e relato do Hackathon. |
| [**Requisitos e Descoberta de Produto**](./docs/requisitos.md) | Contexto, personas, escopo do MVP, roadmap, **12 Requisitos Funcionais (RF)**, **6 Requisitos Não Funcionais (RNF)**, **9 Regras de Negócio (RN)** e fluxo principal em 7 etapas. |
| [**Arquitetura e Fluxo de Dados**](./docs/arquitetura.jpg) | Diagrama completo das camadas de cliente, segurança/KYB, microsserviços, integrações externas e armazenamento. |
| [**Roteiro do Pitch**](./docs/pitch.md) | Roteiro completo de apresentação (5 minutos / 12 slides) utilizado na narrativa do hackathon. |
| [**Mockup Interativo (React)**](./prototype/GiroSedaMockup.jsx) | Componente React demonstrativo (`home`, `details` e `success`) com simulação de compra e emissão de PGRS. |

---

## Estrutura do Repositório

```text
giro-seda/
├── README.md
├── assets/
│   ├── prototipo-comprador.jpg                 # Telas da visão do comprador
│   └── prototipo-produtor.jpg                  # Telas da visão do produtor
├── docs/
│   ├── arquitetura.jpg                         # Diagrama de arquitetura e fluxo de dados
│   ├── fundamentacao-tecnica-e-mercado.pdf     # Documentação Oficial v5.0 (PDF)
│   ├── pitch.md                                # Roteiro completo do pitch (12 slides)
│   └── requisitos.md                           # Requisitos (RF, RNF, RN), personas e fluxos
└── prototype/
    └── GiroSedaMockup.jsx                      # Mockup interativo em React
```

---

## Equipe e Créditos

Projeto desenvolvido em equipe no **Hackathon InovaAgro — Expoingá 2026 (Sociedade Rural de Maringá)**, premiado com o **2º lugar**:

- **Amanda Rodrigues Neves**
- **Gabriela Marotti dos Santos** ([@gabiimarotti](https://github.com/gabiimarotti))
- **Julia Oliveira dos Santos**
- **Julia Yumi Hashimoto**
- **Lorena de Oliveira Dias**
- **Maria Eduarda de Oliveira Carvalho**
