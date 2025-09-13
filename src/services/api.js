const API_URL = 'https://jsonfakery.com/jobs';

export async function fetchJobs() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error("Could not fetch jobs:", error);
        return [];
    }
}