const API_BASE_URL = "http://localhost:8000/api";

export interface SearchRequest {
    query: string;
    session_id?: number | null;
}

export interface Source {
    title: string;
    url: string;
    content: string;
}

export interface SearchResponse {
    session_id: number;
    answer: string;
    sources: Source[];
}

export interface ChatSession {
    id: number;
    title: string;
    created_at: string;
}

export interface ChatMessage {
    id: number;
    role: "user" | "ai";
    content: string;
    sources?: Source[];
    created_at: string;
}

export const api = {
    search: async (data: SearchRequest): Promise<SearchResponse> => {
        const response = await fetch(`${API_BASE_URL}/search`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            throw new Error("Search failed");
        }
        return response.json();
    },

    getHistory: async (): Promise<ChatSession[]> => {
        const response = await fetch(`${API_BASE_URL}/history`);
        if (!response.ok) throw new Error("Failed to fetch history");
        return response.json();
    },

    getSession: async (id: number): Promise<ChatMessage[]> => {
        const response = await fetch(`${API_BASE_URL}/history/${id}`);
        if (!response.ok) throw new Error("Failed to fetch session");
        return response.json();
    }
};
