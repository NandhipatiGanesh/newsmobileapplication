const API_KEY = "de24b582ec754320ab566e71b525efcb";
const BASE_URL = "https://newsapi.org/v2";

export async function fetchTopHeadlines(country: string = "us") {
  try {
    const res = await fetch(`${BASE_URL}/top-headlines?country=${country}&apiKey=${API_KEY}`);
    const data = await res.json();
    console.log(data);  
    return data.articles || [];
  } catch (err) {
    console.error("Error fetching news:", err);
    return [];
  }
}
