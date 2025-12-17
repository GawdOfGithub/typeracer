export const fetchText = async () => {
  try {
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();
    return data.content;
  } catch (error) {
    console.error("Error fetching quote:", error);
    return "Error loading quote. Press Tab to try again.";
  }
};