import postgres from "postgres";

const url = process.env.DATABASE_URL;
export const sql = url
  ? postgres(url, { ssl: "require", max: 5, idle_timeout: 20, connect_timeout: 10, prepare: false })
  : null;
