const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

interface RequestOptions extends RequestInit {
  data?: any;
}

export async function fetchApi<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { data, headers, ...customConfig } = options;

  const config: RequestInit = {
    ...customConfig,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (data) {
    config.body = JSON.stringify(data);
  }

  // Remove leading slash if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;

  try {
    const response = await fetch(`${API_URL}/${cleanEndpoint}`, config);
    
    // In case the response is not JSON (like 204 No Content), handle it gracefully
    let responseData;
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    if (!response.ok) {
      let errorMessage = 'API request failed';
      if (typeof responseData === 'object' && responseData !== null && responseData.message) {
        errorMessage = responseData.message;
      } else if (typeof responseData === 'string' && responseData.trim().startsWith('<')) {
        errorMessage = `API Error: ${response.status} ${response.statusText}`;
      } else if (typeof responseData === 'string' && responseData.trim() !== '') {
        errorMessage = responseData;
      } else {
        errorMessage = `API Error: ${response.status} ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    return responseData as T;
  } catch (error) {
    console.error(`API Fetch Error [${endpoint}]:`, error);
    throw error;
  }
}
