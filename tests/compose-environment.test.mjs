import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

test("standard deployment forwards the object prefix and temporary credential token", () => {
  const compose = readFileSync(
    new URL("../compose.yaml", import.meta.url),
    "utf8",
  );
  for (const key of ["DOCLEUS_S3_PREFIX", "DOCLEUS_S3_SESSION_TOKEN"]) {
    assert.ok(
      compose.includes(`${key}: \${${key}:-}`),
      `${key} must reach the application container`,
    );
  }
  const overrides = JSON.parse(
    execFileSync(
      process.execPath,
      [fileURLToPath(new URL("../docker/env-overrides.mjs", import.meta.url))],
      {
        env: {
          PATH: process.env.PATH,
          DOCLEUS_S3_BUCKET: "docs",
          DOCLEUS_S3_PREFIX: "team/docs/",
          DOCLEUS_S3_SESSION_TOKEN: "temporary-token",
        },
        encoding: "utf8",
      },
    ),
  );
  assert.equal(
    overrides.plugins.find((row) => row.id === "blobs").config.prefix,
    "team/docs/",
  );
  assert.ok(!JSON.stringify(overrides).includes("temporary-token"));
});

for (const file of ["compose.yaml", "compose.small.yaml"]) {
  test(`${file} forwards every documented OIDC setting`, () => {
    const compose = readFileSync(
      new URL(`../${file}`, import.meta.url),
      "utf8",
    );
    const supplied = {
      DOCLEUS_OIDC_ISSUER: "https://id.example.test",
      DOCLEUS_OIDC_CLIENT_ID: "docs",
      DOCLEUS_OIDC_ID: "staff",
      DOCLEUS_OIDC_SCOPES: "openid email groups",
      DOCLEUS_OIDC_SIGNUP: "auto",
    };
    const env = { PATH: process.env.PATH };
    for (const [key, value] of Object.entries(supplied)) {
      if (compose.includes(`${key}: \${${key}:-}`)) env[key] = value;
    }
    const result = JSON.parse(
      execFileSync(
        process.execPath,
        [
          fileURLToPath(
            new URL("../docker/env-overrides.mjs", import.meta.url),
          ),
        ],
        { env, encoding: "utf8" },
      ),
    );
    const source = result.plugins.find((row) => row.id === "oidc").config
      .sources[0];
    assert.equal(source.id, "staff");
    assert.deepEqual(source.scopes, ["openid", "email", "groups"]);
    assert.equal(source.signup, "auto");
  });
}
