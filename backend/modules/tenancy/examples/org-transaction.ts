import type { Pool, PoolClient } from 'pg';

/**
 * Runs `work` in a transaction where RLS sees only `organizationId`.
 * SET LOCAL lasts until the end of the transaction, so a pooled connection never leaks it.
 */
export async function withOrg<T>(pool: Pool, organizationId: string, work: (db: PoolClient) => Promise<T>): Promise<T> {
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    await db.query("SELECT set_config('app.org_id', $1, true)", [organizationId]);
    const result = await work(db);
    await db.query('COMMIT');
    return result;
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  } finally {
    db.release();
  }
}
