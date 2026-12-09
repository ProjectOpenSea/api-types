/* eslint-disable */
// AUTO-GENERATED — do not edit by hand.
// Regenerate with: pnpm --filter @opensea/api-types run generate
//
// Runtime scope metadata derived from the OpenAPI spec's `AuthScope` schema
// (`enum` plus aligned `x-enum-*` metadata arrays), which os2-core
// emits from its canonical `auth/scopes.json`.

import type { AuthScope } from "./schemas-generated.js"

/** Per-scope metadata for every OpenSea API auth scope, in spec order. */
export const AUTH_SCOPES = [
  {
    name: "read:eligibility",
    displayName: "Check drop eligibility",
    description: "Check drop eligibility for authenticated wallet",
    group: "read",
    endpoints: ["/api/v2/drops/{slug}/eligibility"],
    mcpTools: ["check_drop_eligibility"],
  },
  {
    name: "read:favorites",
    displayName: "View favorites and watchlist",
    description: "View favorites and watchlist for authenticated account",
    group: "read",
    endpoints: ["/api/v2/account/{address}/favorites","/api/v2/account/{address}/token_watchlist","/api/v2/account/{address}/perpetual_watchlist"],
    mcpTools: ["get_favorites"],
  },
  {
    name: "read:packs",
    displayName: "View pack rips",
    description: "View pack rip history, with prices and sell-back outcomes, for every wallet linked to the authenticated account",
    group: "read",
    endpoints: ["/api/v2/account/{address}/pack_rips"],
    mcpTools: [],
  },
  {
    name: "read:social",
    displayName: "View social relationships",
    description: "View follows, watches, followers, and following for the authenticated account",
    group: "read",
    endpoints: ["/api/v2/accounts/{address_or_username}/relationship","/api/v2/accounts/{address_or_username}/followers","/api/v2/accounts/{address_or_username}/following"],
    mcpTools: ["view_social_graph"],
  },
  {
    name: "read:tools",
    displayName: "View saved tools and toolkits",
    description: "View saved tools and toolkits for the authenticated account",
    group: "read",
    endpoints: ["/api/v2/saved-tools","/api/v2/toolkits","/api/v2/toolkits/{toolkit_slug}"],
    mcpTools: ["list_saved_tools"],
  },
  {
    name: "read:wallets",
    displayName: "View linked wallets and agent relationships",
    description: "View wallet state for the authenticated account, currently agent ownership relationships including pending proposals",
    group: "read",
    endpoints: ["/api/v2/accounts/agent-relationships"],
    mcpTools: ["get_agent_relationships"],
  },
  {
    name: "write:favorites",
    displayName: "Manage favorites and watchlist",
    description: "Add and remove favorites and watchlist entries for authenticated account",
    group: "write",
    endpoints: ["/api/v2/watchlist"],
    mcpTools: ["manage_watchlist"],
  },
  {
    name: "write:posts",
    displayName: "Publish posts",
    description: "Create and delete OpenSea signals for the authenticated account",
    group: "write",
    endpoints: ["/api/v2/signals","/api/v2/signals/{signal_id}"],
    mcpTools: [],
  },
  {
    name: "write:social",
    displayName: "Manage social relationships",
    description: "Follow, unfollow, watch, and unwatch profiles, and link or unlink an X account, for the authenticated account",
    group: "write",
    endpoints: ["/api/v2/accounts/{address_or_username}/follow","/api/v2/accounts/{address_or_username}/watch","/api/v2/accounts/social/x/link","/api/v2/accounts/social/x/link/{link_id}","/api/v2/accounts/social/x"],
    mcpTools: ["manage_social_graph"],
  },
  {
    name: "write:tools",
    displayName: "Manage saved tools and toolkits",
    description: "Save and remove tools and manage toolkits for the authenticated account",
    group: "write",
    endpoints: ["/api/v2/saved-tools","/api/v2/toolkits","/api/v2/toolkits/{toolkit_id}/save"],
    mcpTools: ["save_tool","unsave_tool"],
  },
  {
    name: "write:orders",
    displayName: "Create and cancel orders",
    description: "Create and cancel orders and submit catalog offer feedback on behalf of authenticated account",
    group: "write",
    endpoints: ["/api/v2/orders/chain/{chain}/protocol/{protocol_address}/{order_hash}/cancel","/api/v2/catalog_offers/actions","/api/v2/catalog_offers","/api/v2/catalog_offers/{catalog_offer_id}/cancel","/api/v2/catalog_offers/{catalog_offer_id}/reports","/api/v2/catalog_offers/{catalog_offer_id}/feedback"],
    mcpTools: ["cancel_orders"],
  },
  {
    name: "write:drops",
    displayName: "Creator Studio drop management",
    description: "Manage Creator Studio drops for authenticated account",
    group: "write",
    endpoints: ["/api/v2/drops/{slug}","/api/v2/drops/{slug}/allowlist","/api/v2/drops/{slug}/allowlist/validate","/api/v2/drops/{slug}/prereveal-item","/api/v2/drops/{slug}/items","/api/v2/drops/{slug}/items/media","/api/v2/drops/{slug}/items/media/save-batch","/api/v2/drops/{slug}/items/manifest","/api/v2/drops/{slug}/items/{token_id}","/api/v2/drops/{slug}/metadata/ipfs","/api/v2/drops/{slug}/metadata/ipfs/{workflow_execution_id}","/api/v2/drops/{slug}/publish","/api/v2/drops/{slug}/unpublish"],
    mcpTools: ["manage_drops"],
  },
  {
    name: "write:collections",
    displayName: "Collection metadata editing",
    description: "Modify collection metadata for authenticated account",
    group: "write",
    endpoints: ["/api/v2/collections/{slug}","/api/v2/collections/{slug}/metadata","/api/v2/collections/{slug}/visibility","/api/v2/collections/{slug}/images/{image_type}","/api/v2/collections/{slug}/media/{placement}","/api/v2/collections/{slug}/pricing_currency","/api/v2/collections/{slug}/creator_fee_enforcement","/api/v2/collections/{slug}/rarity_settings","/api/v2/collections/{slug}/rarity_settings/revert","/api/v2/collections/{slug}/refresh"],
    mcpTools: ["manage_collections"],
  },
  {
    name: "write:profile",
    displayName: "Profile editing",
    description: "Modify profile settings for authenticated account",
    group: "write",
    endpoints: ["/api/v2/profile","/api/v2/profile/username","/api/v2/profile/images","/api/v2/profile/nft-pfp","/api/v2/profile/shelves","/api/v2/profile/shelves/{shelf_id}"],
    mcpTools: ["manage_profile"],
  },
  {
    name: "write:wallets",
    displayName: "Manage linked wallets",
    description: "Link, unlink, manage wallet visibility, and declare agent relationships for the authenticated account",
    group: "write",
    endpoints: ["/api/v2/accounts/agent","/api/v2/accounts/agent-relationships","/api/v2/accounts/agent-relationships/confirm","/api/v2/accounts/wallets/siwx","/api/v2/accounts/wallets/siwx/nonce","/api/v2/accounts/wallets/{wallet}","/api/v2/accounts/wallets/{wallet}/private"],
    mcpTools: ["manage_wallets","manage_agent_account"],
  },
] as const satisfies readonly {
  name: AuthScope
  displayName: string
  description: string
  group: string
  endpoints: readonly string[]
  mcpTools: readonly string[]
}[]

/** Metadata describing a single OpenSea API auth scope. */
export type AuthScopeInfo = (typeof AUTH_SCOPES)[number]
