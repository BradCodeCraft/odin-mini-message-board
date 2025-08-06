import pool from "./pool.js";

/**
 * @returns {Promise<{ id: number, author: string, content: string}[]>}
 */
export async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");

  return rows;
}

/**
 * @param {string} id
 *
 * @returns {Promise<{ id: number, author: string, content: string}>}
 */
export async function getMessageById(id) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [
    id,
  ]);

  return rows[0];
}

/**
 * @param {string} author
 * @param {string} content
 */
export async function postNewMessage(author, content) {
  await pool.query("INSERT INTO messages (author, content) VALUES ($1, $2)", [
    author,
    content,
  ]);
}
