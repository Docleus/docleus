import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

for (const password of [
  "simple-password",
  "with#hash",
  "with/slash",
  "with?query",
  "literal%40escape",
  "unicode-密碼",
]) {
  test(`standard deployment preserves ${password}`, () => {
    const compose = readFileSync(
      new URL("../compose.yaml", import.meta.url),
      "utf8",
    );
    const raw = /^      DOCLEUS_DATABASE_URL: (.+)$/m.exec(compose)?.[1];
    assert.ok(raw);
    const connectionString = raw.replace(
      "${POSTGRES_PASSWORD:?set POSTGRES_PASSWORD}",
      password,
    );
    const env = { PATH: process.env.PATH, CONNECTION_STRING: connectionString };
    if (
      compose.includes(
        "      PGPASSWORD: ${POSTGRES_PASSWORD:?set POSTGRES_PASSWORD}",
      )
    )
      env.PGPASSWORD = password;
    const result = execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `
      import pg from "pg";
      const parameters = new pg.Client({ connectionString: process.env.CONNECTION_STRING }).connectionParameters;
      process.stdout.write(JSON.stringify(parameters.password));
    `,
      ],
      {
        cwd: fileURLToPath(
          new URL("../../docleus-core/packages/core-storage", import.meta.url),
        ),
        env,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
    assert.equal(JSON.parse(result), password);
  });
}
