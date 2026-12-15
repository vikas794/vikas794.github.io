import { describe, expect, it } from "vitest";
import { checkSql } from "./safeSql";

describe("checkSql", () => {
  it("allows a plain SELECT", () => expect(checkSql("SELECT name FROM customers;").ok).toBe(true));
  it("blocks writes and structure changes", () => {
    for (const q of ["DELETE FROM customers", "drop table customers", "UPDATE customers SET name='x'"]) expect(checkSql(q).ok).toBe(false);
  });
  it("blocks a write hidden behind a SELECT", () => {
    expect(checkSql("SELECT 1; DROP TABLE customers").ok).toBe(false);
    expect(checkSql("SELECT * FROM t WHERE x = 1 OR DELETE").ok).toBe(false);
  });
});
