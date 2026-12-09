# shard-tsdb

**GNU GPLv3** · pure-JS time-series database with Blackjack-compressed blocks (memory + IndexedDB backends).

## Install

```bash
npm install shard-tsdb
```

## License & credit

GNU GPLv3 — keep copyright and `NOTICE` attribution. Closed-source distribution needs a [written exception](COMMERCIAL.md).

© 2026 Slid Phi Labs / Corey Tasz

## Support / funding

Free library. Paid support and separate commercial product line: [slidphilabs.com](https://www.slidphilabs.com).

> **Scope:** Historical open-source storage tooling. Not the current SPL Codec / private production stack.

## Value semantics

Values are stored as **integers**: `put`/`putBatch` round each value with `Math.round` before encoding, and timestamps are encoded relative to each block base so epoch-millisecond series round-trip exactly. Float series must be pre-scaled by the caller (for example store centi-degrees as integers).
