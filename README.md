# Aegis | AI-Powered DevOps Incident Copilot

Aegis is a role-aware AI-powered DevOps assistant designed to help engineering teams investigate incidents, analyze application logs, retrieve internal runbooks, and perform controlled DevOps operations using natural language.

The project combines full-stack development, AI engineering, Retrieval-Augmented Generation (RAG), tool orchestration, security, and DevOps practices.

## Project Goals

- Build an AI assistant for DevOps incident investigation.
- Implement role-based access control (RBAC).
- Retrieve relevant information from internal runbooks using RAG.
- Integrate LLMs for intelligent question answering.
- Enable controlled DevOps tool execution.
- Implement input and output guardrails.
- Add caching, observability, and evaluation.
- Deploy the application using Docker and CI/CD.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite

### Backend
- Node.js
- Express.js
- TypeScript
- REST APIs

### Database and Storage
- PostgreSQL
- pgvector
- Prisma ORM
- Redis

### AI and RAG
- Groq API
- Google Gemini API
- Embedding models
- Retrieval-Augmented Generation (RAG)
- Role-filtered vector retrieval

### Security
- JWT authentication
- Password hashing with bcrypt
- Role-Based Access Control (RBAC)
- Input and output guardrails
- Sensitive information redaction

### Tool Integration and Monitoring
- Model Context Protocol (MCP)
- Langfuse
- Structured logging
- AI evaluation tests

### DevOps
- Docker
- GitHub Actions
- CI/CD

## Core Features

### 1. Authentication and Authorization
Secure user authentication and role-based access for Junior, Senior, and Admin users.

### 2. AI-Powered Incident Investigation
Users can describe DevOps problems in natural language and receive contextual troubleshooting assistance.

### 3. Retrieval-Augmented Generation
Aegis retrieves relevant information from internal runbooks and incident reports using semantic search.

### 4. Role-Aware Knowledge Retrieval
Document retrieval is restricted according to the authenticated user's permissions.

### 5. Intelligent Model Routing
Route requests to appropriate LLM providers based on configured policies.

### 6. DevOps Tool Execution
Provide controlled tools for:
- Checking service health
- Fetching recent application logs
- Creating incident tickets

Initial tool integrations will use simulated or safe environments.

### 7. Security Guardrails
Protect the application against sensitive information leakage, unsafe inputs, and inappropriate tool execution.

### 8. Observability and Evaluation
Track model requests, retrieval behavior, tool execution, and response quality.

## Architecture

Aegis follows an eight-layer request lifecycle:

1. Authentication and RBAC
2. Input validation and guardrails
3. Caching and model routing
4. Permission-filtered RAG
5. LLM processing and prompt management
6. MCP tool execution
7. Output validation and guardrails
8. Observability and evaluation

## Project Structure

```text
aegis-devops-copilot/
│
├── client/
│   └── src/
│
├── server/
│   └── src/
│       ├── config/
│       ├── routes/
│       ├── controllers/
│       ├── middleware/
│       ├── services/
│       ├── database/
│       ├── ai/
│       ├── rag/
│       ├── mcp/
│       ├── app.ts
│       └── server.ts
│
├── database/
│   └── migrations/
│
├── data/
│   ├── runbooks/
│   └── incident_reports/
│
├── evals/
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm
- PostgreSQL
- Git

Redis and Docker will be introduced during the relevant implementation stages.

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/aegis-devops-copilot.git
cd aegis-devops-copilot
```

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

### Environment Variables

Create environment files based on the provided `.env.example` files.

Never commit actual API keys, database passwords, JWT secrets, or other credentials.

### Running the Application

Development commands will be documented as the backend and frontend are implemented.

## Development Roadmap

- [ ] Project initialization
- [ ] Express backend setup
- [ ] PostgreSQL database integration
- [ ] Prisma ORM configuration
- [ ] Authentication and RBAC
- [ ] React frontend
- [ ] LLM integration
- [ ] RAG with pgvector
- [ ] Role-aware retrieval
- [ ] MCP tool integration
- [ ] Input and output guardrails
- [ ] Redis caching
- [ ] Observability and evaluation
- [ ] Dockerization
- [ ] GitHub Actions CI/CD
- [ ] Deployment

## Engineering Decisions

PostgreSQL is selected over MongoDB because Aegis relies on relational entities, structured permissions, transactional consistency, and auditability. The pgvector extension also supports semantic vector search without introducing a separate vector database in the initial architecture.

Express and Node.js are selected to maintain a consistent TypeScript ecosystem across the frontend and backend.

These decisions will be evaluated against the project's actual requirements as implementation progresses.

## Security Considerations

- Enforce authorization on the backend.
- Apply permission checks during document retrieval and tool execution.
- Never expose secrets in source code.
- Avoid arbitrary shell command execution.
- Use simulated or controlled environments for initial DevOps operations.
- Record security-relevant actions for auditing.

## Project Status

**Status:** In active development.

This project is being developed incrementally, with an emphasis on understanding the architecture, implementing security correctly, and measuring AI system behavior.

## License

MIT License. See [LICENSE](LICENSE) for details.
