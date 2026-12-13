import { resetTestDatabase } from "../tests/support/test-db";

export default async function globalSetup() {
  await resetTestDatabase();
}
