const API_BASE = 'https://noxer-test.ru/webapp/api';

export const getMainProducts = async () => {
  const response = await fetch(`${API_BASE}/products/on_main`);
  return response.json();
};

export const getFilteredProducts = async (params) => {
  const response = await fetch(`${API_BASE}/products/filter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  });
  return response.json();
};