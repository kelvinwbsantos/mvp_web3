# TRUST Protocol Frontend

Frontend React componentizado para o protocolo TRUST na blockchain.

## 📁 Estrutura de Arquivos

```
src/
├── components/          # Componentes reutilizáveis de UI
│   ├── Button.jsx       # Botão customizado com variantes
│   ├── Card.jsx         # Container com título e ícone
│   ├── Input.jsx        # Campo de input customizado
│   ├── Stat.jsx         # Display de estatísticas
│   ├── Toast.jsx        # Sistema de notificações
│   ├── WalletBanner.jsx # Banner de conexão da carteira
│   └── AddressConfig.jsx # Modal de configuração de endereços
├── panels/              # Painéis principais da aplicação
│   ├── StakingPanel.jsx # Interface de staking
│   ├── DAOPanel.jsx     # Interface de governança DAO
│   ├── DocumentPanel.jsx # Interface de registro de documentos
│   └── TokenPanel.jsx   # Interface do token TRST
├── utils/               # Utilitários e constantes
│   ├── constants.js     # ABIs e endereços dos contratos
│   └── helpers.js       # Funções auxiliares (fmt, short, etc.)
└── App.jsx              # Componente principal
```

## 🚀 Como Executar

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## 🔧 Funcionalidades

### Staking
- Stake/Withdraw de TRST tokens
- Visualização de recompensas acumuladas
- Taxa de recompensa por segundo
- Exit (retirar tudo + recompensas)

### DAO
- Criar propostas de governança
- Votação em propostas ativas
- Execução de propostas aprovadas
- Visualização do progresso de votos

### Documentos
- Registro de documentos na blockchain
- Cálculo automático de hash SHA-256
- Verificação de documentos por hash
- Mint automático de NFT

### Token
- Visualização de saldo e supply total
- Mint de tokens (apenas owner)

## 🎨 Componentes

### Button
```jsx
<Button variant="primary" onClick={handleClick}>Ação</Button>
<Button variant="secondary" small>Secundário</Button>
<Button variant="danger" disabled>Desabilitado</Button>
```

### Card
```jsx
<Card title="Título" icon="⚡" accent="#00ff90">
  <p>Conteúdo do card</p>
</Card>
```

### Input
```jsx
<Input
  label="Campo"
  value={value}
  onChange={setValue}
  placeholder="Digite aqui"
  type="text"
/>
```

### Stat
```jsx
<Stat label="Saldo" value="1000 TRST" sub="disponível" />
```

## 🔗 Contratos

- **MVPToken**: `0x407ef893BFC3a9304855c6d6a91A17eC6A9511f0`
- **StakingRewards**: `0x80A4c4D1A182B2d819281565CA4899c1389Fa368`
- **SimpleDAO**: `0xa33B9A053Be6dB1bA0Fb5C13B9789C5DD2AfBD8a`
- **DocumentRegistry**: `0xbf5D61781408051c3446960f957832D24D349923`

## 🛠️ Tecnologias

- **React 18** com hooks
- **ethers.js v6** para blockchain
- **Vite** para build
- **MetaMask** para carteira
- **Sepolia Testnet** para contratos

## 📝 Desenvolvimento

### Adicionando Novos Componentes

1. Crie o arquivo em `components/` ou `panels/`
2. Exporte como default
3. Importe no `App.jsx` ou componente pai
4. Use props para passar dados e callbacks

### Estilos

- Design system dark com gradientes
- Cores: `#00ff90` (verde), `#7c3aed` (roxo), `#f59e0b` (laranja), `#38bdf8` (azul)
- Fontes: Syne + JetBrains Mono
- Animações suaves com CSS

### Responsividade

- Layout adaptável para desktop e mobile
- Grid responsivo nos painéis
- Componentes flexíveis
