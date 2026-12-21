import { getDatabase } from "@netlify/database";
import { drizzle } from "drizzle-orm/netlify-db";
import * as schema from "../../db/schema";

export { registrations } from "../../db/schema";

function createDb() {
  return drizzle({ client: getDatabase(), schema });
}

let database: ReturnType<typeof createDb> | undefined;

export function getDb() {
  return (database ??= createDb());
}
