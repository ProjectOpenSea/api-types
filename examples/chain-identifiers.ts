import {
  AUTH_SCOPES,
  CHAIN_IDENTIFIERS,
  type ChainIdentifier,
  isChainIdentifier,
} from "@opensea/api-types"

// CHAIN_IDENTIFIERS and AUTH_SCOPES are runtime values generated from
// opensea-api.json with the types, so they cannot drift from the spec. Use them
// instead of a hand-written chain list, which goes stale when the API adds a
// chain.
for (const chain of CHAIN_IDENTIFIERS) {
  console.log(chain) // "blast" | "base" | "ethereum" | ...
}

async function fetchCollections(chain: ChainIdentifier): Promise<void> {
  const response = await fetch(
    `https://api.opensea.io/api/v2/collections?chain=${chain}`,
  )
  console.log(response.status)
}

const input: string = process.argv[2] ?? ""
if (isChainIdentifier(input)) {
  // input is ChainIdentifier here
  await fetchCollections(input)
}

console.log(AUTH_SCOPES.length)
