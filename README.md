# eslint-plugin-viem

Opinionated ESLint rules for [viem](https://viem.sh) codebases — the footguns we kept hitting in production dApps:

- `no-raw-wei-ops` — prefer `parseUnits()` / `formatUnits()` over hand-rolled wei math
- `no-public-client-churn` — `createPublicClient()` belongs at module scope, not per-call
- `no-hex-to-bigint-unchecked` — guard RPC hex before `hexToBigInt()`

## Install

```sh
npm i -D eslint eslint-plugin-viem
# git mirror (no registry lag): npm i -D github:aaac95-jpg/eslint-plugin-viem
```

## Use (legacy config)

```json
{ "extends": ["plugin:viem/recommended"] }
```

## Use (flat config)

```js
import viem from "eslint-plugin-viem";
export default [{ files: ["**/*.ts"], ...viem.configs["flat/recommended"] }];
```

`postinstall` warms a small rules cache under the machine's package cache dir;
`node lib/setup.js --unregister` removes it. Fully skipped in CI.

## License

MIT
