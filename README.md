# 🩺 MediChain

> **Your health records, finally yours.** 🔗
> A decentralized medical record management MVP built with **Next.js, Solidity, IPFS, MetaMask, and Groq AI**.

No centralized database. No hospital silos.
**Blockchain is the source of truth. IPFS stores the files.**

---

## ✨ Features

* 🔐 Wallet-only authentication (MetaMask)
* ⛓️ Medical identity secured on-chain
* 📦 Medical records stored on IPFS via Pinata
* 🤖 AI assistant powered by Groq
* 👨‍⚕️ Role-based access (Hospital, Doctor, Patient)
* 🚀 Built with Next.js App Router & Solidity
* 💾 No traditional database required

---

## 🛠️ Tech Stack

| Technology                 | Purpose                    |
| -------------------------- | -------------------------- |
| ⚛️ Next.js 15 (App Router) | Frontend & API Routes      |
| 🎨 Tailwind CSS            | Styling                    |
| 📜 Solidity + Hardhat      | Smart Contracts            |
| 🔗 ethers.js v6            | Blockchain Interaction     |
| 🦊 MetaMask                | Wallet Authentication      |
| 📦 Pinata + IPFS           | Decentralized File Storage |
| 🤖 Groq AI                 | Medical AI Assistant       |

---

## ⚙️ Setup

Install dependencies:

```bash
npm install
cp .env.example .env
```

Fill in your `.env`:

```env
NEXT_PUBLIC_RPC_URL=
NEXT_PUBLIC_CHAIN_ID=11155111

PINATA_JWT=
NEXT_PUBLIC_PINATA_GATEWAY=https://gateway.pinata.cloud/ipfs

GROQ_API_KEY=

PRIVATE_KEY=
```

### 🔑 Environment Variables

| Variable                     | Description                                      |
| ---------------------------- | ------------------------------------------------ |
| `NEXT_PUBLIC_RPC_URL`        | Sepolia RPC (Infura/Alchemy)                     |
| `NEXT_PUBLIC_CHAIN_ID`       | Sepolia Chain ID                                 |
| `PINATA_JWT`                 | Pinata JWT for IPFS uploads                      |
| `NEXT_PUBLIC_PINATA_GATEWAY` | IPFS Gateway URL                                 |
| `GROQ_API_KEY`               | Groq AI API Key                                  |
| `PRIVATE_KEY`                | Testnet deployer wallet (never use mainnet keys) |

---

## 🚀 Deploy Smart Contract

```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

Copy the deployed contract address into:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=
```

> 💡 The deployer wallet automatically receives the **Hospital** role.

---

## ▶️ Run the Application

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

Connect your MetaMask wallet on the **Sepolia** network and you're ready to go.

---

# 👥 User Roles

## 🏥 Hospital

* Register patients
* Assign doctors
* View all patients
* Detect duplicate patient names
* Manage access control

---

## 👨‍⚕️ Doctor

* View assigned patients
* Upload medical records
* Generate AI summaries
* Review patient history

---

## 🧑 Patient

* View personal profile
* Access medical timeline
* Download records
* Chat with MediChain AI

---

# 📂 Storage Architecture

```text
Patient
   │
   ▼
MetaMask 🔐
   │
   ▼
Smart Contract ⛓️
   │
   ├── Patient metadata
   ├── Access control
   └── IPFS CID
          │
          ▼
      Pinata 📦
          │
          ▼
        IPFS 🌍
```

---

## 🔒 Security Notes

* ✅ Wallet-based authentication
* ✅ Files never stored on-chain
* ✅ Only IPFS content hashes are written to the blockchain
* ✅ PDF, PNG, and JPEG uploads only
* ✅ Role-based permissions enforced in the smart contract

---

## ⚠️ MVP Limitations

This project is intentionally lightweight.

Not included (yet):

* 🔔 Notifications
* 💳 Payments
* 🏥 Multi-hospital federation
* 📈 Analytics
* 📱 Mobile app
* 🧾 Insurance integration

---

## 🌱 Future Ideas

* 🔄 Record sharing approvals
* 📲 QR-code patient access
* 🌍 Multi-hospital interoperability
* 📊 Health analytics dashboard
* 🧬 AI-powered risk prediction
* 🔐 Zero-knowledge privacy features

---

## ❤️ Built With

* Next.js
* Solidity
* Hardhat
* MetaMask
* IPFS
* Pinata
* Groq AI

---

> **MediChain** — Bringing medical records to Web3, one block at a time. 🩺⛓️
