# 🚀 TRUST Protocol - Protocolo Descentralizado de Verificação de Documentos Digitais

[![Solidity](https://img.shields.io/badge/Solidity-^0.8.28-blue)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-19.2.5-blue)](https://reactjs.org/)
[![Ethers.js](https://img.shields.io/badge/Ethers.js-v6.13.4-blue)](https://docs.ethers.org/)
[![Hardhat](https://img.shields.io/badge/Hardhat-2.28.6-yellow)](https://hardhat.org/)
[![OpenZeppelin](https://img.shields.io/badge/OpenZeppelin-5.6.1-green)](https://openzeppelin.com/)

> **TRUST Protocol** é um ecossistema Web3 completo para verificação de integridade, autoria e autenticidade de documentos digitais, utilizando blockchain Ethereum, NFTs como prova de autenticidade, sistema de staking econômico e governança DAO para resolução de disputas.

## 📋 Índice

- [🎯 Visão Geral](#-visão-geral)
- [🏗️ Arquitetura](#️-arquitetura)
- [📦 Instalação](#-instalação)
- [🚀 Uso](#-uso)
- [📚 Contratos Inteligentes](#-contratos-inteligentes)
- [🎨 Frontend](#-frontend)
- [🧪 Testes](#-testes)
- [🔒 Segurança](#-segurança)
- [🌐 Deploy](#-deploy)
- [🛣️ Roadmap](#️-roadmap)
- [🤝 Contribuição](#-contribuição)
- [📄 Licença](#-licença)

## 🎯 Visão Geral

### Problema

Não existe uma forma **descentralizada**, **confiável** e **economicamente segura** de comprovar que um documento digital:

- ✅ **Não foi alterado** (integridade)
- ✅ **Foi assinado por uma entidade específica** (autoria)
- ✅ **Pode ser verificado publicamente** (transparência)
- ✅ **Possui garantias contra fraude** (incentivos econômicos)

### Solução

O TRUST Protocol oferece uma solução completa e descentralizada que permite:

- 🔐 **Geração de hash criptográfico** (SHA-256) de documentos
- ✍️ **Assinatura digital** com carteiras blockchain
- 📝 **Registro imutável** de evidências on-chain
- 🎨 **Emissão de NFTs** como prova de autenticidade
- 💰 **Sistema de staking** com recompensas econômicas
- 🏛️ **Governança DAO** para resolução de disputas

### Casos de Uso

- **📄 Documentos Legais**: Contratos, certidões, procurações
- **🎓 Certificações**: Diplomas, certificados, credenciais
- **📊 Dados Sensíveis**: Relatórios médicos, financeiros
- **🎨 Propriedade Intelectual**: Contratos de licenciamento, direitos autorais

## 🏗️ Arquitetura

### Componentes Principais

```mermaid
flowchart TB
    subgraph "🎨 Frontend (React + Vite)"
        UI[Interface Web3]
        META[MetaMask Integration]
        UPLOAD[Upload de Documentos]
        VERIFY[Verificação em Tempo Real]
    end

    subgraph "🔗 Smart Contracts (Solidity)"
        DR[DocumentRegistry<br/>Core Protocol]
        NFT[DocumentNFT<br/>ERC-721]
        TOKEN[MVPToken<br/>ERC-20]
        STAKING[StakingRewards<br/>Staking System]
        DAO[SimpleDAO<br/>Governance]
    end

    subgraph "🌐 External Services"
        CHAINLINK[Chainlink Price Feed<br/>ETH/USD Oracle]
        IPFS[(IPFS<br/>Document Storage)]
    end

    UI --> DR
    DR --> NFT
    DR --> STAKING
    TOKEN --> STAKING
    TOKEN --> DAO
    STAKING --> CHAINLINK
    NFT --> IPFS
```

### Fluxo de Funcionamento

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend (React)
    participant DR as DocumentRegistry
    participant NFT as DocumentNFT
    participant S as StakingRewards

    U->>F: Upload documento (PDF)
    F->>F: Calcula hash SHA-256
    U->>F: Assina hash com MetaMask
    F->>DR: registerDocument(hash, signature, tokenURI)
    DR->>DR: Valida stake mínimo do usuário
    DR->>NFT: mintDocument(user, tokenURI)
    NFT-->>DR: Retorna tokenId
    DR-->>F: Confirmação de registro
    F-->>U: NFT de prova emitido + dados on-chain

    Note over U,S: Sistema de recompensas ativo
    U->>S: stake(TRST) - opcional
    S-->>U: Recompensas baseadas em staking + preço ETH
```

## 📦 Instalação

### Pré-requisitos

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 ou **yarn**
- **MetaMask** (extensão do navegador)
- **Git**

### Setup do Projeto

```bash
# Clone o repositório
git clone <repository-url>
cd mvp_web3

# Instale dependências do backend (contratos)
npm install

# Instale dependências do frontend
cd frontend
npm install
cd ..

# Configure variáveis de ambiente
cp .env.example .env
# Edite .env com suas chaves privadas e RPC URLs
```

### Configuração do Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Sepolia Testnet
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_WITHOUT_0x

# Etherscan (opcional)
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_API_KEY
```

## 🚀 Uso

### Desenvolvimento Local

```bash
# Terminal 1: Deploy local (Hardhat Network)
npm run deploy:local

# Terminal 2: Inicie o frontend
cd frontend
npm run dev
```

Acesse `http://localhost:5173` no navegador.

### Deploy em Testnet

```bash
# Deploy em Sepolia
npm run deploy:sepolia
```

### Demonstração Web3

```bash
# Execute script de demonstração
npm run web3:demo
```

## 📚 Contratos Inteligentes

### MVPToken (ERC-20)

**Endereço Sepolia:** `0x407ef893BFC3a9304855c6d6a91A17eC6A9511f0`

Token de governança e staking do protocolo.

```solidity
// Principais funções
function mint(address to, uint256 amount) external onlyOwner
function balanceOf(address account) external view returns (uint256)
function transfer(address to, uint256 amount) external returns (bool)
```

### DocumentNFT (ERC-721)

**Endereço Sepolia:** `0x9A5Ec2d85A7a46E06fEA6AA868067AF032d53B89`

NFTs que representam prova de autenticidade de documentos.

```solidity
// Principais funções
function mintDocument(address to, string calldata tokenURI_) external returns (uint256)
function setAuthorizedMinter(address minter, bool allowed) external onlyOwner
function tokenURI(uint256 tokenId) external view returns (string memory)
```

### DocumentRegistry

**Endereço Sepolia:** `0xbf5D61781408051c3446960f957832D24D349923`

Contrato core do protocolo - registra e verifica documentos.

```solidity
// Principais funções
function registerDocument(bytes32 documentHash, bytes calldata signature, string calldata tokenURI_) external returns (uint256)
function verifyDocument(bytes32 documentHash) external view returns (DocumentRecord memory)
function setMinStakeToRegister(uint256 newMinStake) external onlyOwner
```

**Estrutura DocumentRecord:**
```solidity
struct DocumentRecord {
    bytes32 hash;          // Hash SHA-256 do documento
    address signer;        // Endereço que registrou
    uint256 timestamp;     // Timestamp do registro
    uint256 tokenId;       // ID do NFT emitido
    bytes signature;       // Assinatura digital
    bool exists;           // Flag de existência
}
```

### StakingRewards

**Endereço Sepolia:** `0x80A4c4D1A182B2d819281565CA4899c1389Fa368`

Sistema de staking com recompensas dinâmicas baseadas no preço ETH/USD.

```solidity
// Principais funções
function stake(uint256 amount) external
function withdraw(uint256 amount) external
function getReward() external
function earned(address account) external view returns (uint256)
function updateRewardRateFromOracle() external onlyOwner
```

**Características:**
- Recompensas ajustadas automaticamente via Chainlink
- Proteção contra reentrancy
- Cálculos precisos de recompensas por token

### SimpleDAO

**Endereço Sepolia:** `0xa33B9A053Be6dB1bA0Fb5C13B9789C5DD2AfBD8a`

Sistema de governança para resolução de disputas.

```solidity
// Principais funções
function createProposal(address target, uint256 value, bytes calldata data, string calldata description) external returns (uint256)
function vote(uint256 proposalId, bool support) external
function executeProposal(uint256 proposalId) external
```

**Estrutura Proposal:**
```solidity
struct Proposal {
    address proposer;      // Criador da proposta
    address target;        // Contrato alvo
    uint256 value;         // Valor em wei
    bytes data;           // Dados da chamada
    string description;   // Descrição da proposta
    uint256 deadline;     // Prazo para votação
    uint256 forVotes;     // Votos a favor
    uint256 againstVotes; // Votos contra
    bool executed;        // Status de execução
}
```

## 🎨 Frontend

### Tecnologias

- **React 19** - Framework JavaScript moderno
- **Vite** - Build tool rápido para desenvolvimento
- **Ethers.js v6** - Biblioteca Web3
- **MetaMask Integration** - Conexão com carteiras

### Estrutura de Componentes

```
frontend/src/
├── components/          # Componentes UI reutilizáveis
│   ├── Button.jsx      # Botão customizável
│   ├── Card.jsx        # Container de conteúdo
│   ├── Input.jsx       # Campo de entrada
│   ├── Stat.jsx        # Display de estatísticas
│   ├── Toast.jsx       # Notificações
│   └── ...
├── panels/             # Painéis funcionais
│   ├── StakingPanel.jsx    # Interface de staking
│   ├── DAOPanel.jsx        # Interface de governança
│   ├── DocumentPanel.jsx   # Registro/verificação de documentos
│   └── TokenPanel.jsx      # Gestão de tokens
├── utils/              # Utilitários
│   ├── constants.js    # ABIs e endereços
│   └── helpers.js      # Funções auxiliares
└── App.jsx            # Componente principal
```

### Funcionalidades

#### 📄 Registro de Documentos
1. Upload de arquivo (PDF, DOC, etc.)
2. Cálculo automático de hash SHA-256
3. Assinatura digital via MetaMask
4. Registro on-chain e emissão de NFT

#### ⚡ Sistema de Staking
1. Stake de tokens TRST
2. Acompanhamento de recompensas em tempo real
3. Recompensas ajustadas pelo preço ETH/USD
4. Withdraw e claim de rewards

#### 🏛️ Governança DAO
1. Criação de propostas
2. Votação baseada em balance de tokens
3. Execução automática de propostas aprovadas

#### 🪙 Gestão de Tokens
1. Mint de novos tokens (owner only)
2. Consulta de balances
3. Transferências

## 🧪 Testes

### Executar Testes

```bash
# Execute todos os testes
npm test

# Execute testes com relatório de cobertura
npm run test:coverage

# Execute testes específicos
npx hardhat test test/Protocol.js
```

### Testes Implementados

- ✅ **Mint de NFT** - Apenas owner ou minters autorizados
- ✅ **Registro de Documentos** - Validação de stake mínimo
- ✅ **Sistema de Staking** - Depósito, retirada e recompensas
- ✅ **Governança DAO** - Criação, votação e execução de propostas
- ✅ **Integração Oráculo** - Ajuste dinâmico de recompensas

## 🔒 Segurança

### Medidas Implementadas

- ✅ **ReentrancyGuard** - Proteção contra ataques de reentrância
- ✅ **Ownable** - Controle de acesso administrativo
- ✅ **SafeERC20** - Transferências seguras de tokens
- ✅ **Validações de Entrada** - Verificação rigorosa de parâmetros
- ✅ **Solidity ^0.8.28** - Proteções automáticas contra overflow/underflow

### Auditoria

**Status:** ✅ **AUDITORIA CONCLUÍDA** - [Ver Relatório Completo](AUDITORIA_RELATORIO.md)

**Resultados:**
- 🟢 **14/14 testes passando** (100% de sucesso)
- 🔴 **0 vulnerabilidades críticas**
- 🟡 **1 vulnerabilidade média** (rate limiting)
- 🟢 **2 vulnerabilidades baixas** (eventos e magic numbers)

**Ferramentas Utilizadas:**
- Hardhat para testes unitários e integração
- Análise manual de código linha por linha
- Validação contra padrões OpenZeppelin
- Chainlink Price Feed real (não mock)

**Conclusão:** Seguro para produção com melhorias sugeridas.

## 🌐 Deploy

### Endereços em Sepolia Testnet

| Contrato | Endereço | Explorer |
|----------|----------|----------|
| **MVPToken** | `0x407ef893BFC3a9304855c6d6a91A17eC6A9511f0` | [Link](https://sepolia.etherscan.io/address/0x407ef893BFC3a9304855c6d6a91A17eC6A9511f0) |
| **DocumentNFT** | `0x9A5Ec2d85A7a46E06fEA6AA868067AF032d53B89` | [Link](https://sepolia.etherscan.io/address/0x9A5Ec2d85A7a46E06fEA6AA868067AF032d53B89) |
| **DocumentRegistry** | `0xbf5D61781408051c3446960f957832D24D349923` | [Link](https://sepolia.etherscan.io/address/0xbf5D61781408051c3446960f957832D24D349923) |
| **StakingRewards** | `0x80A4c4D1A182B2d819281565CA4899c1389Fa368` | [Link](https://sepolia.etherscan.io/address/0x80A4c4D1A182B2d819281565CA4899c1389Fa368) |
| **SimpleDAO** | `0xa33B9A053Be6dB1bA0Fb5C13B9789C5DD2AfBD8a` | [Link](https://sepolia.etherscan.io/address/0xa33B9A053Be6dB1bA0Fb5C13B9789C5DD2AfBD8a) |

### Configuração de Deploy

```javascript
// ignition/modules/Protocol.js
const DECIMALS = 18n;
const INITIAL_SUPPLY = 1_000_000n * 10n ** DECIMALS;
const REWARD_RATE = 10_000_000_000_000n;  // 0.00001 TRST por segundo
const REFERENCE_ETH_USD = 2_000n * 10n ** 8n;  // $2000 ETH
const QUORUM = 100_000n * 10n ** DECIMALS;  // 100k TRST
const VOTING_PERIOD = 3n * 24n * 60n * 60n;  // 3 dias
const MIN_STAKE_TO_REGISTER = 100n * 10n ** DECIMALS;  // 100 TRST
```

## 🛣️ Roadmap

### ✅ Fase 1 - MVP (Concluída)
- [x] Contratos inteligentes básicos
- [x] Frontend funcional
- [x] Deploy em testnet
- [x] Integração com oráculo

### 🚧 Fase 2 - Melhorias (Em Desenvolvimento)
- [ ] Sistema de disputas completo
- [ ] Suporte a múltiplos tipos de documento
- [ ] Interface mobile responsiva
- [ ] Integração com IPFS/Arweave

### 🔮 Fase 3 - Expansão (Planejada)
- [ ] Suporte multi-chain (Polygon, Arbitrum)
- [ ] Sistema de reputação
- [ ] Marketplace de documentos
- [ ] Integração com serviços governamentais

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, siga estes passos:

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Diretrizes de Contribuição

- Siga os padrões de código existentes
- Adicione testes para novas funcionalidades
- Atualize a documentação conforme necessário
- Certifique-se de que todos os testes passam

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Suporte

Para suporte ou dúvidas:

- 📧 **Email:** [seu-email@exemplo.com]
- 💬 **Discord:** [link-do-discord]
- 📖 **Documentação:** [link-da-docs]

## 🙏 Agradecimentos

- **OpenZeppelin** - Por bibliotecas de contratos seguros
- **Chainlink** - Por oráculos confiáveis
- **Hardhat** - Por ferramentas de desenvolvimento
- **Ethereum Community** - Por inspiração e conhecimento

---

**TRUST Protocol** - Construindo confiança através da blockchain. 🔐✨
        U->>G: Vota (governanca)
        G-->>U: Resultado e penalidade/recompensa
    end
```



### 4) Componentes do protocolo

#### `DocumentRegistry`

Armazena:

- hash do documento;
- endereco do assinante;
- timestamp.
- exige stake minimo para permitir novo registro.

#### `NFT (ERC-721)`

Representa o documento assinado. E emitido apos o registro e serve como:

- prova publica;
- ativo verificavel;
- elemento de rastreabilidade e auditoria.

#### `Token (ERC-20)`

Utilizado para:

- staking;
- governanca (votacao da DAO);
- incentivos economicos.

#### `Staking Contract`

Usuarios depositam tokens como garantia economica para:

- validacao de comportamento;
- participacao em disputas;
- alinhamento de incentivos.

#### `DAO (Governanca)`

Responsavel por:

- resolver disputas;
- votar com base em tokens;
- decidir penalidades e recompensas.

### 5) Justificativa dos padroes ERC

#### ERC-20 (Token)

Funcao no protocolo:

- meio de incentivo economico e governanca.

Justificativa:

- permite staking;
- permite votos ponderados por token;
- cria "skin in the game".

Exemplo:

- usuario faz stake ao registrar/validar;
- em disputa desfavoravel, pode perder parte do stake.

#### ERC-721 (NFT)

Funcao no protocolo:

- representar cada documento assinado como ativo unico.

Justificativa:

- cada documento possui identidade unica (hash);
- facilita rastreabilidade, auditoria e integracao com wallets/marketplaces.

#### Contrato de Staking

Funcao:

- estabelecer garantia economica contra fraude.

Justificativa:

- sem custo economico, o sistema incentiva comportamento oportunista;
- com stake, existe risco financeiro para conduta maliciosa.

#### DAO

Funcao:

- resolver disputas sem autoridade central.

Justificativa:

- remove intermediarios;
- aumenta transparencia;
- viabiliza decisao coletiva auditavel.

### 6) Justificativa tecnica da arquitetura

- **Hash (SHA-256):** garante integridade do PDF.
- **Assinatura digital:** garante autoria via chave privada.
- **NFT:** fornece prova permanente do documento.
- **Token + staking:** cria seguranca economica e desincentivo a fraude.
- **DAO:** resolve conflitos de forma descentralizada.
- **Blockchain:** assegura imutabilidade e auditabilidade.

### 7) Resumo final

O protocolo combina:

- criptografia (hash + assinatura) para integridade e autoria;
- NFT para representacao unica e verificavel do documento;
- token + staking para seguranca economica;
- DAO para resolucao descentralizada de disputas.

Resultado: um sistema completo de verificacao de documentos digitais sem necessidade de intermediarios.

## Instrucoes (Passo a passo)

## Unidade 1 - Capitulo 5

### Objetivo

Consolidar conhecimentos avancados por meio da construcao de um MVP completo.

### Escopo obrigatorio do MVP

O protocolo devera conter:

- Token ERC-20;
- NFT (ERC-721 ou ERC-1155);
- contrato de staking;
- mecanismo basico de governanca (DAO simplificada);
- integracao com oraculo;
- integracao Web3 via frontend React (sem backend);
- deploy em testnet.

### Etapa 1 - Modelagem

- Definir o problema que o protocolo resolve.
- Criar diagrama de arquitetura (contratos + fluxo).
- Justificar a escolha dos padroes ERC.

### Etapa 2 - Implementacao

Desenvolver:

- token ERC-20 utilizando biblioteca OpenZeppelin;
- NFT ERC-721 ou ERC-1155;
- contrato de staking com recompensa;
- contrato de governanca simples.

### Etapa 3 - Seguranca

Aplicar:

- protecao contra reentrancy;
- controle de acesso;
- uso de Solidity `^0.8.x`.

Executar auditoria com:

- Slither;
- Mythril;
- Hardhat.

Entregar relatorio simples de auditoria com:

- principais riscos encontrados;
- severidade;
- mitigacoes aplicadas.

### Etapa 4 - Oraculo

Integrar consumo de dados externos utilizando:

- Chainlink ou API3.

Exemplo de uso:

- utilizar preco ETH/USD para ajustar dinamicamente a recompensa de staking.

Implementacao atual no projeto:

- `StakingRewards` possui `priceFeed` configuravel;
- funcao `updateRewardRateFromOracle()` recalcula `rewardRatePerSecond`;
- referencia base de preco (`referencePriceUsd`) para normalizacao;
- mock de oraculo em `contracts/mocks/MockPriceFeed.sol` para testes.

### Etapa 5 - Integracao Web3

Criar script ou mini frontend utilizando:

- `ethers.js` ou
- `web3.py`.

Demonstrar:

- mint de NFT (via registro de documento);
- stake de tokens;
- votacao na DAO.

Implementacao neste repositorio:

- script `scripts/web3-demo.js` (Node.js + `ethers.js` via Hardhat Runtime).

### Etapa 6 - Deploy

Deploy obrigatorio em:

- Sepolia (ou outra testnet EVM).

Entregar:

- endereco dos contratos;
- link do explorer;
- README explicativo.

## Como executar (resumo pratico)

### 1) Configurar ambiente

1. Copie `.env.example` para `.env`.
2. Preencha:
  - `PRIVATE_KEY`
  - `SEPOLIA_RPC_URL`
  - `ETHERSCAN_API_KEY` (opcional, para verify).

### 2) Compilar e testar

```bash
npm run compile
npm test
```

### 3) Deploy do protocolo

Local:

```bash
npm run deploy:local
```

Sepolia:

```bash
npm run deploy:sepolia
```

### 4) Rodar demonstracao da Etapa 5

1. Preencha no `.env` os enderecos dos contratos:
  - `TOKEN_ADDRESS`
  - `NFT_ADDRESS`
  - `STAKING_ADDRESS`
  - `REGISTRY_ADDRESS`
  - `DAO_ADDRESS`
2. Inicie node local (se usar localhost):

```bash
npx hardhat node
```

1. Execute o script Web3:

```bash
npm run web3:demo
```

O script demonstra os 3 fluxos exigidos:

- stake de token;
- registro de documento (com mint de NFT pelo `DocumentRegistry`);
- votacao em proposta da DAO.

## Checklist de entrega

- Relatorio tecnico em PDF
- Link do GitHub
- Video demonstrativo (5-10 minutos)
- Relatorio de auditoria (Slither, Mythril, Hardhat)
- Enderecos dos contratos em testnet
- Links do explorer (Sepolia)

## Planos futuros

Para evoluir o protocolo de um MVP para uma arquitetura mais robusta e descentralizada, o controle administrativo sera migrado gradualmente para governanca DAO.

### Roadmap de descentralizacao da governanca

1. **Fase inicial (atual):**
  funcoes administrativas sob `owner` para acelerar desenvolvimento e iteracao do MVP.
2. **Fase intermediaria:**
  migracao do `owner` para uma carteira multisig (ex.: Safe), reduzindo risco de chave unica.
3. **Fase avancada:**
  adicao de timelock para operacoes criticas, com periodo de espera e transparencia on-chain.
4. **Fase final:**
  transferencia progressiva de poderes administrativos para a DAO (governanca por voto em token), com regras e parametros definidos publicamente.

### Beneficios esperados

- menor risco de centralizacao;
- maior transparencia e previsibilidade das decisoes;
- maior confianca da comunidade;
- alinhamento com boas praticas de protocolos Web3 em producao.

