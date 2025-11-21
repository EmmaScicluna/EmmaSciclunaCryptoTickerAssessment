export async function getTickers() {
  try {
    const response = await fetch("http://localhost:3000/api/tickers");
    if (!response.ok) {
      console.error("Status:", response.status); 
      throw new Error("Network response not ok");
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch tickers:", error);
    throw error;
  }
}
