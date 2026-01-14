const ENDPOINT = "https://cloud.codesupply.co/endpoint/react/data.json";

export async function fetchPosts(signal) {
    const res = await fetch(ENDPOINT, { signal });

    if (!res.ok) {
        throw new Error(
            `Failed to load posts: ${res.status} ${res.statusText}`
        );
    }

    const data = await res.json();

    if (!Array.isArray(data)) {
        throw new Error("Unexpected API response: expected an array of posts.");
    }

    return data;
}
