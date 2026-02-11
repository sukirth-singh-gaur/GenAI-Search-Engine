# AI Neural Search Engine

A high-performance, agentic search engine that synthesizes real-time answers from the web using Retrieval-Augmented Generation (RAG).

This project implements a sophisticated query processing pipeline that decomposes user questions, executes parallel search operations, and streams synthesized answers with citations. It addresses the "knowledge cutoff" limitation of standard LLMs by grounding generation in live data.



## System Architecture

The system follows a microservices architecture separating the frontend user interface from the inference engine.

### High-Level Data Flow

1.  **User Query:** The Next.js frontend captures the user's intent.
2.  **Query Decomposition (Agent):** The FastAPI backend uses a small LLM (Llama-3-8b via Groq) to rewrite the query into multiple search-optimized strings.
3.  **Parallel Retrieval:** The system executes concurrent search requests against the Tavily API.
4.  **Context Construction:** Retrieved content is filtered, parsed, and assembled into a semantic context window.
5.  **Generative Synthesis:** A large LLM (Llama-3-70b) synthesizes the final answer based *only* on the retrieved context to minimize hallucinations.
6.  **Streaming Response:** The answer is piped to the client via Server-Sent Events (SSE) for sub-300ms time-to-first-token latency.
7.  **Persistence:** Interaction data is stored in PostgreSQL for history tracking and future context awareness.

## Technology Stack

### Backend (Inference Engine)
-   **Language:** Python 3.10+
-   **Framework:** FastAPI (Asynchronous Web Server)
-   **Orchestration:** LangChain
-   **LLM Provider:** Groq (Llama 3 8b/70b for low-latency inference)
-   **Search Provider:** Tavily API (Optimized for RAG)
-   **Database:** PostgreSQL (with pgvector support)
-   **ORM:** SQLAlchemy

### Frontend (User Interface)
-   **Framework:** Next.js 14 (App Router)
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **State Management:** React Hooks
-   **Streaming:** Server-Sent Events (SSE)

## Features

-   **Real-Time Web Access:** Bypasses LLM training cutoffs by fetching live data.
-   **Citation-Backed Answers:** Every claim is cross-referenced with its source URL to ensure factual accuracy.
-   **Low Latency Architecture:** Optimized for speed using Groq's LPU (Language Processing Unit) hardware and async Python execution.
-   **Chat History:** Persistent storage of user sessions using a relational database schema.
-   **Markdown Rendering:** Full support for code blocks, tables, and lists in generated responses.

## Installation & Setup

### Prerequisites
-   Docker & Docker Compose
-   Node.js v18+
-   Python 3.10+

### 1. Clone the Repository
```bash
git clone [https://github.com/sukirth-singh-gaur/ai-search-engine.git](https://github.com/sukirth-singh-gaur/ai-search-engine.git)
cd ai-search-engine

```

### 2. Environment Configuration

Create a `.env` file in the `backend/` directory:

```env
GROQ_API_KEY=your_groq_key
TAVILY_API_KEY=your_tavily_key
DATABASE_URL=postgresql://admin:root@localhost:5432/ai_search_engine

```

### 3. Start Database (Docker)

```bash
docker-compose up -d

```

Access pgAdmin at `http://localhost:5050` (User: `admin@admin.com` / Pass: `root`)

### 4. Start Backend Server

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn main:app --reload

```

### 5. Start Frontend Application

```bash
cd frontend
npm install
npm run dev

```

The application will be available at `http://localhost:3000`.

## API Documentation

The backend exposes a Swagger UI at `http://localhost:8000/docs`.

### Primary Endpoints

**POST** `/api/search`
Initiates a search workflow.

* **Input:** `{ "query": "string", "session_id": int | null }`
* **Output:** Streamed text or JSON object containing answer and source metadata.

**GET** `/api/history`
Retrieves past search sessions.

* **Output:** List of chat sessions ordered by date.

## Example Workflow

**User Query:** *"What is the battery life of iPhone 16?"*

**Internal Execution Log:**

1. **Agent Analysis:** Breaks query into "iPhone 16 battery capacity mAh", "iPhone 16 battery test results", "iPhone 16 vs 15 battery life".
2. **Search:** Tavily API returns results from MacRumors, TechRadar, and Apple Support.
3. **Context Window:**
* Source 1 (MacRumors): "The iPhone 16 features a 3561 mAh battery..."
* Source 2 (TechRadar): "In our tests, it lasted 18 hours of video playback..."


4. **Synthesis:** "The iPhone 16 is reported to have a 3561 mAh battery, which translates to approximately 18 hours of video playback [1][2]."

## Future Improvements

* **Multimodal Analysis:** Integration of Gemini 1.5 Flash to parse images and charts within search results.
* **Vector Memory:** Implementation of pgvector to allow the system to recall details from previous separate conversations.
* **Hybrid Search:** Combining dense vector retrieval with sparse keyword search for improved accuracy on niche topics.
