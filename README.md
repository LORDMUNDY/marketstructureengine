```text
market structure engine

a proprietary discretionary analysis method translated from
written rules into a deterministic, dependency free engine
that produces the same read on any market, every time.

status: in daily use and powering scheduled reports
language: javascript
source: private
updated: december 2026

> what it does
  - reads any candle series and returns a structured, rule
    referenced market read
  - powers scheduled market reports that combine the read with
    live on chain data
  - event driven alerts when key conditions change
  - command line scanner for batch analysis across markets and
    timeframes

> engineering
  - 724 line formal specification with traceable rule
    references
  - zero third party dependencies
  - 53 unit tests and 6,322 lines of code; report output
    matched manual expert analysis exactly on its first
    production run
  - regression tests pinned to real recorded market data

> stack
  - javascript
  - node.js
  - cli

> preview
  node card.mjs

source code is proprietary · sevenoflondon.xyz
```

<p><a href="https://github.com/LORDMUNDY/marketstructureengine"><img src="https://img.shields.io/badge/status-daily%20use-00e5ff?style=flat-square&labelColor=1c1c1c&color=00e5ff" alt="status: daily use"></a> <a href="https://github.com/LORDMUNDY/marketstructureengine"><img src="https://img.shields.io/badge/language-javascript-00e5ff?style=flat-square&labelColor=1c1c1c&color=00e5ff&logo=javascript&logoColor=00e5ff" alt="language: javascript"></a> <a href="https://nodejs.org"><img src="https://img.shields.io/badge/runtime-node.js-00e5ff?style=flat-square&labelColor=1c1c1c&color=00e5ff&logo=nodedotjs&logoColor=00e5ff" alt="runtime: node.js"></a> <a href="https://github.com/LORDMUNDY/marketstructureengine/blob/main/LICENSE.md"><img src="https://img.shields.io/badge/source-private-00e5ff?style=flat-square&labelColor=1c1c1c&color=00e5ff" alt="source: private"></a> <a href="https://sevenoflondon.xyz"><img src="https://img.shields.io/badge/site-sevenoflondon.xyz-00e5ff?style=flat-square&labelColor=1c1c1c&color=00e5ff" alt="site: sevenoflondon.xyz"></a></p>

<p><a href="https://github.com/LORDMUNDY"><img src="https://avatars.githubusercontent.com/u/370743645?v=4&s=40" width="20" height="20" alt="LORDMUNDY"></a><a href="https://github.com/LORDMUNDY"><img src="https://img.shields.io/badge/built%20by-LORDMUNDY-00e5ff?style=flat-square&labelColor=1c1c1c&color=00e5ff" height="20" alt="built by LORDMUNDY"></a></p>
