import { query } from "@/lib/db";

/**
 * Everything the app keeps about a person. Apple and Google refuse an app that has sign-in but no way to delete the
 * account — so every table that holds a person's data is listed here (add a line when you add such a table).
 */
const PERSONAL_TABLES: { table: string; column: string }[] = [
  { table: "app_users", column: "id" },
  { table: "push_tokens", column: "user_id" },
  { table: "content_reports", column: "reporter_id" },
  { table: "blocked_users", column: "user_id" },
  { table: "blocked_users", column: "blocked_id" },
];

export async function deletePersonalData(userId: string): Promise<void> {
  for (const { table, column } of PERSONAL_TABLES) {
    await query(`delete from ${table} where ${column} = $1`, [userId]);
  }
}
