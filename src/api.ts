// Base URL for the coffee menu API
const API_URL = 'https://api.sampleapis.com/coffee/hot';

// Shape of each item returned by the remote coffee API
export interface ApiCoffeeItem {
  id: number;
  title: string;
  description: string;
  ingredients: string[];
  image: string;
}

/**
 * Fetches the hot-coffee menu from the public Sample APIs endpoint.
 * Throws on non-2xx status so callers can catch network/server errors.
 */
export const fetchCoffeeMenu = async (): Promise<ApiCoffeeItem[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }
  return response.json();
};
