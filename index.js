const crypto = require("crypto");
const bcrypt = require("bcrypt");

/**
 * Generates a secure, random API key and its hashed version.
 * @returns {Promise<{apiKey: string, hashedKey: string}>}
 */
async function generateApiKey() {
  // 1. Generate a random, unguessable key (e.g., 32 bytes and convert to hex string)
  // The key must be sufficiently random and long enough to be unguessable.
  const apiKey = crypto.randomBytes(32).toString("hex");

  // 2. Hash the key before storing it in the database for security (like a password).
  const saltRounds = 10;
  const hashedKey = await bcrypt.hash(apiKey, saltRounds);

  // 3. The plain API key is returned to the user (e.g., in a signup response),
  // while the hashedKey is stored in the database.
  console.log("API key:", apiKey);
  console.log("Hashed key:", hashedKey);
}

generateApiKey();

// Example Usage (in an async function or top-level await if supported)
// generateApiKey().then(keys => {
//   console.log("Generated API Key:", keys.apiKey);
//   console.log("Hashed Key (for DB):", keys.hashedKey);
// });
