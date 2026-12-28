// fetch() that parses JSON and throws on an error response. The error carries
// the response's status code as `status`.
export const fetchJson = async (url, options) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    const error = new Error(`${response.status} from ${url}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
};
