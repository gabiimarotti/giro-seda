# Requisitos e Descoberta de Produto — Giro Seda

> **Projeto:** Giro Seda (Bolsa Transacional de Subprodutos da Sericicultura)  
> **Contexto:** 2º lugar no Hackathon InovaAgro / Expoingá 2026 (Sociedade Rural de Maringá)  
> **Equipe:** Amanda Rodrigues Neves, Gabriela Marotti dos Santos, Julia Oliveira dos Santos, Julia Yumi Hashimoto, Lorena de Oliveira Dias e Maria Eduarda de Oliveira Carvalho  

---

## 1. Contexto e Problema

A cadeia produtiva da sericicultura brasileira é altamente concentrada — o estado do Paraná detém **86% da produção nacional de seda**, operando com uma base de **mais de 2.100 famílias produtoras** (entre 2.000 e 2.500 sericicultores integrados) e grandes fiações centralizadoras (fontes: DERAL/SEAB-PR, IDR-Paraná e registros industriais). Embora o foco comercial seja o fio de seda (produzido em ambiente 100% livre de agrotóxicos), o processo gera grandes volumes de subprodutos biológicos de alto valor que hoje são descartados ou subutilizados:

- **Crisálida (Pupa):** resíduo do cozimento de casulos nas fiações; possui até **70% de proteína pura**, com alta demanda potencial na indústria de nutrição animal (*Pet Food* premium e piscicultura).
- **Cama do Bicho-da-Seda:** resíduo de manejo nos galpões rurais (dejetos, restos de folhas de amoreira e ecdises); rica em Nitrogênio (N) e Potássio (K), ideal para biofertilizantes e compostagem.
- **Galhadas de Amoreira:** biomassa lignocelulósica proveniente da poda; rica em Carbono (C), aplicável como biomassa energética (caldeiras) ou bioinsumo estruturante de solo/compostagem.

### Dores Identificadas
1. **Urgência biológica (degradação rápida):** a crisálida úmida entra em decomposição e fermentação poucas horas após o cozimento, gerando odores, vetores e passivo sanitário se não for escoada rapidamente.
2. **Paralisia burocrática e risco ambiental:** a legislação exige rastreabilidade e Plano de Gerenciamento de Resíduos Sólidos (**PGRS**). A complexidade documental e o medo de multas fazem produtores e fiações optarem pelo descarte em vez da venda.
3. **Abismo comercial B2B:** pequenos produtores e fiações não possuem canal estruturado para conectar-se a indústrias de nutrição animal, bioinsumos e biotecnologia. Negociações informais (ex.: grupos de WhatsApp) não oferecem segurança jurídica nem rastreabilidade.

### Por que Economia Circular + Marketplace B2B?
O **Giro Seda** substitui o modelo linear (*extrair → produzir → descartar*) por uma operação de **economia circular** via marketplace B2B *asset-light* (sem frota, armazém ou estoque próprio). A solução conecta a oferta da sericicultura diretamente a setores em forte expansão — como o mercado brasileiro de bioinsumos, que faturou **R$ 6,2 bilhões em 2025** (+28% no ano, com **194 milhões de hectares** tratados, segundo dados da Croplife Brasil / Canal Rural) — unindo **transação comercial** e **estruturação do compliance ambiental (PGRS)** em um único fluxo.

---

## 2. Personas

### 2.1. Gerador de Resíduos (Sericicultor Familiar e Indústria de Fiação)
- **Perfil resumido:** Produtores rurais integrados (agricultura familiar no Paraná) que geram cama do bicho-da-seda e galhadas de amoreira, além de indústrias de fiação que geram grandes volumes diários de crisálida fresca.
- **Principais dores:**
  - Custo ou trabalho com descarte de biomassa que poderia gerar receita.
  - Rápida deterioração da crisálida após o cozimento.
  - Dificuldade técnica e receio de multas ao lidar com documentação ambiental (PGRS).
  - Falta de acesso direto a indústrias compradoras e baixa disponibilidade de tempo para ferramentas complexas.
- **Objetivos na plataforma:** Anunciar lotes de forma rápida pelo celular (baixa fadiga cognitiva), transformar passivo ambiental em receita, escoar a carga sem gerir frete e operar com respaldo legal.

### 2.2. Indústria Compradora (Nutrição Animal, Bioinsumos e Biotecnologia)
- **Perfil resumido:** Empresas B2B (fábricas de ração *Pet Food*, piscicultura, fabricantes de biofertilizantes/compostagem e caldeiras/energia) que buscam proteínas alternativas e biomassa orgânica limpa.
- **Principais dores:**
  - Falta de rastreabilidade e documentação ambiental válida ao comprar de pequenos geradores.
  - Risco de autuação ambiental e de fraudes (lotes inexistentes ou já degradados).
  - Dificuldade em localizar fornecedores dispersos e obter dados técnicos claros (peso, frescor e endereço) para programar logística.
- **Objetivos na plataforma:** Encontrar lotes verificados com foto real, peso específico, data de geração/cozimento e endereço completo; fechar compra com segurança jurídica (PGRS) e organizar a retirada (FOB).

### 2.3. Responsável Técnico Homologado (Engenheiro Ambiental / Consultor Parceiro)
- **Perfil resumido:** Profissional habilitado (parceiro da plataforma) responsável pela validação técnica e assinatura legal dos documentos ambientais gerados a partir das transações.
- **Principais dores:** Coleta manual, fragmentada e demorada de dados operacionais junto aos geradores rurais para elaboração de PGRS.
- **Objetivos na plataforma:** Receber escopos de PGRS já pré-preenchidos com os dados exatos da transação, auditar com agilidade, assinar digitalmente e emitir a Anotação de Responsabilidade Técnica (**ART**).

---

## 3. Escopo e Funcionalidades Principais

### MVP (Apresentado no Hackathon)
- **Marketplace B2B (Visão Comprador):**
  - Vitrine de lotes disponíveis (Crisálida, Cama do Bicho-da-Seda e Galhadas de Amoreira).
  - Tela de detalhes do lote com foto real tirada pelo produtor, categoria/tipo de resíduo, peso específico, valor total, data/hora de cozimento ou geração, descrição da condição do material, endereço completo de retirada e indicação de logística FOB.
  - Fluxo de compra com acionamento da geração de PGRS (cruzamento de CNPJs) e confirmação da transação com resumo documental.
- **Cadastro de Oferta (Visão Gerador):**
  - Painel simplificado com acompanhamento de receita acumulada e acesso rápido para anunciar novo lote.
  - Formulário enxuto em etapas: captura de foto pela câmera, seleção visual do tipo de resíduo, peso específico, data/hora de geração/cozimento e endereço pré-preenchido.
- **Compliance, Pagamento e Logística (Arquitetura do Produto):**
  - Modelo logístico estritamente **FOB** (frete, carregamento e MTR sob responsabilidade do comprador).
  - Pré-preenchimento automatizado do **PGRS** vinculado à auditoria e emissão de **ART** por engenheiro ambiental homologado.
  - Travas antifraude: validação cadastral **KYB** (CNPJ, CNAE e Licença Ambiental), foto em tempo real com GPS/timestamp e pagamento em custódia (*escrow*).
  - Monetização 100% transacional via **Take Rate** (sem mensalidade).

### Evoluções Futuras (Roadmap)
- **Integração direta via API com órgãos ambientais:** comunicação automatizada com **SINIR** e **SGA-PR** (incluindo eventual emissão de MTR e CDF, fora do escopo do MVP).
- **Expansão setorial:** replicação da plataforma para outras cadeias do agronegócio (suinocultura, avicultura e cana-de-açúcar), utilizando a sericicultura no Paraná como mercado inicial (*beachhead market*).
- **Gestão automatizada de SLA e *downgrade* de carga:** monitoramento de janela de retirada (ex.: 24h a 48h para crisálida fresca) com redirecionamento automático para compostagem ou biogás em caso de atraso do comprador.
- **Parcerias institucionais para aquisição:** integração de canais de *onboarding* junto a fiações centralizadoras e órgãos de assistência técnica (ex.: IDR-Paraná).
- **Relatórios de impacto ESG e módulo financeiro avançado:** consolidação de indicadores ambientais para compradores corporativos e integração definitiva com gateway de pagamento/Pix em custódia *(A definir)*.

---

## 4. Requisitos Funcionais (RF)

| ID | Requisito Funcional | Descrição |
| :--- | :--- | :--- |
| **RF01** | Cadastro e autenticação por perfil | Permitir cadastro e login segmentados para **Gerador** (produtor/fiação), **Comprador B2B** e **Responsável Técnico Homologado**. |
| **RF02** | Validação cadastral KYB do comprador | Validar CNPJ, CNAE e Licença Ambiental do comprador no *onboarding*, habilitando a compra apenas para categorias de biomassa compatíveis com sua licença. |
| **RF03** | Cadastro de lote pelo gerador | Permitir o anúncio de lotes informando categoria do resíduo (Crisálida, Cama do Bicho-da-Seda ou Galhadas de Amoreira), peso específico, preço, descrição/condição e endereço completo de retirada. |
| **RF04** | Captura obrigatória de foto em tempo real | Exigir registro fotográfico do lote diretamente pela câmera nativa no aplicativo (bloqueando upload da galeria), anexando automaticamente metadados de data, hora e geolocalização (GPS). |
| **RF05** | Registro de data/hora de cozimento ou geração | Capturar e exibir a data/hora exata do cozimento (no caso da crisálida) ou da coleta/poda (cama e galhadas) para controle de frescor biológico. |
| **RF06** | Listagem e visualização detalhada de lotes | Exibir no marketplace os lotes disponíveis com foto do produtor, tag da categoria, vendedor verificado, peso específico, valor do lote, data de geração/cozimento, endereço completo e aviso de logística FOB. |
| **RF07** | Compra de lote com aceite de SLA FOB | Permitir que compradores homologados efetuem a compra do lote mediante aceite dos termos de retirada FOB (prazo de retirada e responsabilidade logística). |
| **RF08** | Retenção financeira em custódia (*Escrow*) | Reter o pagamento efetuado pelo comprador em conta de custódia da plataforma até a confirmação da retirada física da carga. |
| **RF09** | Pré-preenchimento automatizado do PGRS | Gerar automaticamente o escopo estruturado do PGRS no ato da compra, utilizando os dados transacionais (CNPJs de origem e destino, tipo de resíduo, peso específico, data e localização). |
| **RF10** | Validação técnica e emissão de ART | Encaminhar o PGRS pré-preenchido para revisão, assinatura digital e emissão de ART por um engenheiro ambiental homologado na plataforma. |
| **RF11** | Confirmação bilateral de retirada e repasse | Permitir que comprador e gerador confirmem eletronicamente a retirada física da carga no local indicado, disparando o repasse (Pix/transferência) ao gerador descontado o *Take Rate*. |
| **RF12** | Consulta de documentos e histórico | Disponibilizar aos usuários o acesso aos PDFs dos PGRS/ARTs emitidos ("Meus Documentos") e, ao gerador, o resumo de valores recebidos no mês. |

---

## 5. Requisitos Não Funcionais (RNF)

- **RNF01 — Usabilidade e Baixa Fadiga Cognitiva:** A interface do gerador deve ser *mobile-first*, com botões grandes, ícones intuitivos, preenchimento prévio de endereço e fluxo reduzido (4 a 5 passos) para facilitar o uso por agricultores familiares em campo.
- **RNF02 — Segurança e Prevenção a Fraudes:** O sistema deve aplicar controle de acesso baseado em perfil e licença ambiental (compliance preventivo), validar integridade de metadados (GPS e *timestamp*) das imagens e proteger dados cadastrais e fiscais *(padrões de criptografia e adequação LGPD: A definir)*.
- **RNF03 — Desempenho e Atualização em Tempo Real:** A publicação e atualização de status de lotes perecíveis (especialmente crisálida) devem ocorrer em tempo real para minimizar o tempo entre geração e retirada *(metas exatas de latência e concorrência: A definir)*.
- **RNF04 — Disponibilidade e Escalabilidade em Nuvem:** A arquitetura deve ser 100% digital (*asset-light*) e hospedada em nuvem (ex.: AWS, Google Cloud ou Azure), permitindo escalar o volume de transações sem infraestrutura física própria *(SLA de disponibilidade e provedor definitivo: A definir)*.
- **RNF05 — Auditabilidade e Rastreabilidade:** Todas as transações, fotos com geolocalização, aceites de SLA, validações técnicas e documentos PGRS/ART devem ser armazenados com trilha de auditoria imutável.
- **RNF06 — Conectividade em Ambiente Rural *(Suposição)*:** A aplicação mobile deve ser otimizada para operar com baixo consumo de dados em conexões móveis instáveis típicas de zonas rurais *(suporte a preenchimento offline com sincronização posterior: A definir)*.

---

## 6. Regras de Negócio (RN)

- **RN01 — Categorias Permitidas no MVP:** A plataforma aceita exclusivamente três subprodutos da sericicultura (produção livre de agrotóxicos): **Crisálida (Pupa)**, **Cama do Bicho-da-Seda** e **Galhadas de Amoreira**.
- **RN02 — Compliance Preventivo (KYB):** Empresas sem CNPJ regularizado ou sem CNAE e Licença Ambiental compatíveis com o recebimento/processamento da biomassa anunciada não podem concluir a compra (botão de compra bloqueado ou lote oculto).
- **RN03 — Logística FOB e Exclusão do MTR:** Toda a operação de transporte (agendamento de caminhão, frete, carregamento e emissão de MTR/nota fiscal de transporte) é de responsabilidade exclusiva da indústria compradora. O Giro Seda não opera frotas, não mantém estoque e **não emite MTR** no MVP.
- **RN04 — Validade Legal do PGRS:** A plataforma automatiza apenas a coleta de dados e o pré-preenchimento do PGRS. Para validade jurídica perante órgãos fiscalizadores, o documento exige obrigatoriamente revisão, assinatura digital e emissão de **ART** por engenheiro ambiental homologado.
- **RN05 — Autenticidade Visual do Lote:** É proibido o envio de fotos armazenadas na galeria do aparelho; a foto do lote deve ser capturada na hora pela câmera do aplicativo com registro de GPS e data/hora.
- **RN06 — Liberação de Pagamento por Custódia (*Escrow*):** O valor pago pela indústria fica retido na plataforma e só é liberado ao produtor/fiação após a confirmação presencial e eletrônica da retirada do lote por ambas as partes.
- **RN07 — SLA de Retirada de Biomassa Perecível:** Na compra de lotes frescos (como crisálida), o comprador assume compromisso de retirada dentro de uma janela definida *(sugestão discutida: 24h a 48h; prazo contratual exato: A definir)*. Caso o atraso cause degradação do material, o comprador arca com o valor pago e a carga pode ser redirecionada (*downgrade*) para compostagem ou biogás.
- **RN08 — Modelo de Monetização (*Take Rate*):** Não há cobrança de mensalidade ou taxa de cadastro. O Giro Seda retém uma comissão percentual sobre o valor bruto de cada lote efetivamente vendido *(percentual exato do Take Rate: A definir)*.
- **RN09 — Estratégia Geográfica Inicial:** A operação inicia focada no estado do Paraná (86% da produção nacional), priorizando a entrada via fiações centralizadoras e expandindo para produtores familiares integrados.

---

## 7. Fluxo Principal do Usuário

1. **Onboarding e Homologação:** O gerador cadastra sua propriedade/fiação com endereço fixo. A indústria compradora cadastra seu CNPJ, CNAE e Licença Ambiental, passando pela validação KYB para liberação de acesso às categorias permitidas.
2. **Anúncio do Subproduto (Gerador):** Ao gerar um lote, o produtor ou fiação abre o app, tira uma foto em tempo real pela câmera (capturando GPS e horário), seleciona o tipo de resíduo, informa peso específico, data/hora de cozimento ou coleta, define o preço e publica a oferta.
3. **Descoberta e Análise (Comprador):** A indústria acessa o marketplace, visualiza os lotes disponíveis em sua região e analisa foto real, peso específico, data de geração/cozimento, preço e endereço completo para viabilidade logística FOB.
4. **Compra e Custódia Financeira:** O comprador aceita o SLA de retirada FOB e clica em **"Gerar PGRS e Comprar Lote"**. O valor é debitado e mantido em custódia (*escrow*) pela plataforma.
5. **Estruturação e Validação do PGRS:** O sistema cruza os dados da transação (CNPJs, biomassa, peso e destino), pré-preenche o PGRS e o envia ao engenheiro ambiental homologado, que audita, assina digitalmente e emite a ART. O PDF final é disponibilizado na plataforma e enviado às partes.
6. **Retirada Física (FOB):** A indústria compradora agenda e envia o caminhão ao endereço cadastrado (emitindo seu próprio MTR de transporte, fora da plataforma) dentro da janela de SLA.
7. **Confirmação e Liquidação:** No momento da coleta, comprador e gerador confirmam a retirada no aplicativo. A plataforma libera o pagamento ao gerador (via Pix/transferência), descontando automaticamente a comissão (*Take Rate*) do Giro Seda.