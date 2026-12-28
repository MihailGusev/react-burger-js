import { ingredientsUrl } from '@utils/constants.js';

async function getIngredients(abortSignal) {
  const response = await fetch(ingredientsUrl, { signal: abortSignal });
  if (!response.ok) {
    throw new Error(`Failed to fetch ingredients (HTTP ${response.status})`);
  }
  const parsed = await response.json();
  if (!parsed?.success) {
    throw new Error('Ingredients API did not report success');
  }
  const result = parsed.data;
  if (!Array.isArray(result)) {
    throw new Error('Expected an array in the ingredients response data');
  }

  return result;
}

export default getIngredients;
