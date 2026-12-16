export async function apiClient<T>(
  url: string,
): Promise<T> {
  // Sends an HTTP GET request to the provided URL.
  const response = await fetch(url);

  // Checks whether the HTTP response was successful.
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }

  // Converts the JSON response into JavaScript data.
  const data: T = await response.json();

  // Returns the parsed data to the caller.
  return data;
}
