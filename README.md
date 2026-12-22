<div align="center">
  <a href="https://ichikajs.vercel.app/">
    <img src="https://ichikajs.vercel.app/images/ichika.png" width="500" alt="Ichika"/>
  </a>
</div>

<p align="center">
  <a href="https://www.npmjs.com/package/ichika"><img src="https://img.shields.io/npm/v/ichika" alt="npm"/></a>
  <img src="https://img.shields.io/badge/runtime-Bun-000000" alt="Bun"/>
  <img src="https://img.shields.io/badge/third--party%20deps-0-brightgreen" alt="Dependencies"/>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License"/></a>
  <a href="https://ichikajs.vercel.app/"><img src="https://img.shields.io/badge/docs-Ichika--docs-722f37" alt="Docs"/></a>
</p>

<hr />

Ichika (“one flower” 🌸 in Japanese) is a class-based web framework for Bun. One class per resource, built-in validation, and zero third-party runtime dependencies.

## Quick Start

```bash
bun create ichika my-app && cd my-app && bun install && bun dev
```

## Example

```ts
import { Ichika, IchikaKey, IchikaValidator, type IchikaContext, type ValidationSchema } from "ichika";

type User = { name: string; age: number };

class UserValidator extends IchikaValidator {
  override rules(): ValidationSchema {
    return {
      name: { type: "string", required: true, min: 3, max: 50 },
      age: { type: "number", required: true, min: 18 },
    };
  }
}

class UserKey extends IchikaKey {
  constructor() {
    super("/users");
  }

  protected override register(): void {
    this.routes("post", "/", this.createUser, [new UserValidator()]);
  }

  private createUser(c: IchikaContext): Response {
    return c.response.json(c.valid<User>(), 201);
  }
}

new Ichika(3000).unlock(new UserKey()).listen();
```

## Documentation

[ichikajs.vercel.app](https://ichikajs.vercel.app/)

## License

[MIT](LICENSE) © 2026-present, [Storm 18](https://github.com/storm8een)