import { describe, test, expect } from "bun:test";
import { IchikaResponse } from "../../src/core/response";

describe("IchikaResponse", () => {
  test("json sets the body, status and Content-Type", async () => {
    const res: Response = new IchikaResponse().json({ name: "Daphne" }, 201);

    expect(res.status).toBe(201);
    expect(res.headers.get("Content-Type")).toBe("application/json");
    expect(await res.json()).toEqual({ name: "Daphne" });
  });

  test("noContent returns an empty 204", async () => {
    const res: Response = new IchikaResponse().noContent();

    expect(res.status).toBe(204);
    expect(res.headers.get("Content-Type")).toBeNull();
    expect(await res.text()).toBe("");
  });
});