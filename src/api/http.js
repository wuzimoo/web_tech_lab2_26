const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function httpJSON(path, options = {}) {
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });

    if (!response.ok) {
      const error = new Error('Помилка під час запиту до сервера');
      error.status = response.status;
      error.statusText = response.statusText;
      throw error;
    }

    if (response.status === 204) {
      return null;
    }

    return response.json();
  } catch (error) {
    if (error.message === 'Failed to fetch') {
      throw new Error('Мережа недоступна або сервер не відповідає');
    }
    throw error;
  }
}
