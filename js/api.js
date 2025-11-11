const API_BASE_URL = "https://jsonplaceholder.typicode.com/posts"

export async function loadPosts() {
    try {
        const response = await fetch(API_BASE_URL)
        const data = await response.json()
        return data;
    }
    catch(error) {
        console.error(error)
    }
}