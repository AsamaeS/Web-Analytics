const API_BASE_URL = "http://localhost:8000";

export interface Source {
    _id?: string;
    type: "URL" | "RSS" | "FTP";
    endpoint: str;
    frequency: str;
    rate_limit: number;
    status: "ACTIVE" | "INACTIVE" | "ERROR";
    created_at?: string;
    updated_at?: string;
}

export const api = {
    async getSources() {
        const response = await fetch(`${API_BASE_URL}/sources`);
        if (!response.ok) throw new Error("Failed to fetch sources");
        return response.json();
    },

    async createSource(source: Omit<Source, "_id">) {
        const response = await fetch(`${API_BASE_URL}/sources`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(source),
        });
        if (!response.ok) throw new Error("Failed to create source");
        return response.json();
    },

    async deleteSource(id: string) {
        const response = await fetch(`${API_BASE_URL}/sources/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) throw new Error("Failed to delete source");
        return response.json();
    },

    async updateSource(id: string, source: Partial<Source>) {
        const response = await fetch(`${API_BASE_URL}/sources/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(source),
        });
        if (!response.ok) throw new Error("Failed to update source");
        return response.json();
    },

    async getCrawledData(source_id?: string) {
        const url = source_id ? `${API_BASE_URL}/data?source_id=${source_id}` : `${API_BASE_URL}/data`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch crawled data");
        return response.json();
    }
};
