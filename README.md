# DAO Governance DApp 🚀

A simple decentralized governance application where users can connect their wallet and vote on a DAO proposal using smart contracts deployed on a local Hardhat blockchain.

The project uses:

- Solidity (Smart Contracts)
- Hardhat (Local Ethereum Node)
- Next.js (Frontend)
- Docker + Docker Compose (Containerization)

Users can:

- Connect MetaMask wallet
- View proposal
- Vote For / Against / Abstain

---

## 📌 Project Overview

This DAO Governance DApp demonstrates a basic on-chain voting mechanism.

It includes:

- Governance Token contract
- Governor contract
- Next.js frontend UI
- Hardhat local blockchain
- Dockerized services

All services can be started using a single Docker Compose command.

---

## 🛠 Setup (Local Without Docker)

### Install dependencies

```bash
npm install
```

Start Hardhat node
npx hardhat node
Deploy contracts (in new terminal)
npx hardhat run scripts/deploy.js --network localhost
Start frontend
cd frontend
npm run dev
Open:

http://localhost:3000
🐳 Docker Setup (Recommended)
Run everything using one command:

docker compose up --build
Services started:

Hardhat node → localhost:8545

Frontend → localhost:3000

Open browser:

http://localhost:3000
### 🗳 Voting Explanation
Connect MetaMask wallet

Ensure network is Localhost (8545)

DAO proposal will appear

Click:

Vote For

Vote Against

Abstain

Confirm transaction in MetaMask

Vote is recorded on blockchain

### 📁 Folder Structure
dao-governance/
│
├── contracts/          # Solidity smart contracts
│   ├── GovernanceToken.sol
│   ├── MyGovernor.sol
│
├── frontend/           # Next.js frontend
│   ├── app/
│   ├── public/
│   ├── package.json
│
├── scripts/            # Deployment scripts
│
├── Dockerfile.frontend
├── Dockerfile.hardhat
├── docker-compose.yml
├── hardhat.config.js
├── package.json
└── README.md
### ✅ Technologies Used
Solidity

Hardhat

Next.js

Ethers.js

Docker

Docker Compose

### 🏁 Result
Users can successfully:

Connect wallet

View DAO proposal

Cast votes

See blockchain transactions locally

