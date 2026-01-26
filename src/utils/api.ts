class TmdbApi {
  private apiKey: string;
  private baseUrl: string;

  constructor() {}

  async getTrendingMovies() {
    try {
      const res = await axios.get(
        `${BASE_URL}/trending/movie/week?language=en&api_key=${API_KEY}`,
      );
      return res.data;
    } catch (e) {
      console.error("Error fetching trending movies", e);
    }
  }

  private get() {}
}

const API = new TmdbApi();

export default API;
