export const fetchText = async () => {
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json(); // <--- The missing step
    console.log(data);
    return data.content; // The API returns an object like { content: "...", author: "..." }
}