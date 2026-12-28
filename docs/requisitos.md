# Requisitos e Modelagem de Produto — Giro Seda

Documento base de concepção do **Giro Seda**, marketplace de economia circular para resíduos e subprodutos da sericicultura (**2º lugar no Hackathon InovaAgro — Expoingá / Sociedade Rural de Maringá, maio/2026**).

---

## 1. Dores Mapeadas

1. **Desperdício e subaproveitamento:** subprodutos e resíduos gerados na sericicultura frequentemente não encontram destino comercial adequado.
2. **Assimetria de informação:** produtores têm dificuldade para localizar compradores recorrentes, enquanto indústrias não possuem visibilidade centralizada da oferta disponível.
3. **Ausência de histórico e rastreabilidade:** negociações informais dificultam a comprovação de origem, volume e destino final do material.

---

## 2. Personas

| Persona | Papel | Principal Necessidade |
| :--- | :--- | :--- |
| **Produtor(a) de Sericicultura** | Oferta | Anunciar subprodutos com facilidade, reduzir descarte e gerar receita extra com previsibilidade. |
| **Indústria / Comprador(a)** | Demanda | Encontrar insumos reaproveitáveis filtrando por tipo, volume e proximidade, com informações confiáveis. |
| **Gestor(a) / Entidade Parceira** *(futuro)* | Governança | Acompanhar indicadores agregados de volume reaproveitado e impacto da economia circular. |

---

## 3. Requisitos Funcionais (MVP)

- **RF01 — Cadastro de perfis:** permitir cadastro diferenciado para produtores e compradores/indústrias.
- **RF02 — Publicação de subprodutos:** permitir registrar lote com tipo/categoria, descrição, volume estimado, unidade de medida, disponibilidade e localização.
- **RF03 — Consulta e filtros:** permitir busca de ofertas por categoria, faixa de quantidade e região.
- **RF04 — Solicitação e negociação:** permitir que compradores manifestem interesse em um lote e registrem o status da negociação.
- **RF05 — Rastreabilidade básica:** manter histórico cronológico das etapas da transação (`Publicado` → `Em negociação` → `Fechado` → `Coletado / Concluído`).

---

## 4. Requisitos Não Funcionais

- **RNF01 — Clareza e simplicidade:** fluxo objetivo para uso tanto por produtores quanto por compradores sem necessidade de treinamento extenso.
- **RNF02 — Integridade de dados:** cada transação deve referenciar de forma única o produtor, o comprador e o lote ofertado.
- **RNF03 — Escalabilidade de domínio:** estrutura preparada para receber novas categorias de subprodutos e métricas ambientais.
- **RNF04 — Privacidade:** exibição controlada de dados de contato e localização exata apenas após avanço na negociação.

---

## 5. Regras de Negócio

- **RN01:** Todo lote publicado deve pertencer a um produtor cadastrado e informar quantidade maior que zero.
- **RN02:** Um lote concluído ou cancelado não deve mais aparecer como disponível nas buscas públicas.
- **RN03:** Alterações de status da transação devem gerar registro de data/hora para fins de rastreabilidade.
- **RN04:** Negociações só podem ser confirmadas quando houver quantidade disponível compatível com a demanda solicitada.

---

## 6. Visão Preliminar de Dados

```mermaid
erDiagram
    USUARIO ||--o{ LOTE_SUBPRODUTO : publica
    USUARIO ||--o{ TRANSACAO : participa
    LOTE_SUBPRODUTO ||--o{ TRANSACAO : origina
    TRANSACAO ||--o{ HISTORICO_STATUS : registra

    USUARIO {
        int id PK
        string nome
        string tipo "produtor | comprador"
        string regiao
    }
    LOTE_SUBPRODUTO {
        int id PK
        int produtor_id FK
        string categoria
        decimal quantidade
        string unidade
        string status "disponivel | reservado | concluido"
        date disponivel_em
    }
    TRANSACAO {
        int id PK
        int lote_id FK
        int comprador_id FK
        decimal quantidade_negociada
        string status
        datetime criada_em
    }
    HISTORICO_STATUS {
        int id PK
        int transacao_id FK
        string status_anterior
        string status_novo
        datetime alterado_em
    }
```
