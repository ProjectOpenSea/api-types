import type {
  OperationQueryParams,
  OperationResponse,
  Schemas,
} from "@opensea/api-types"

// Wire types: keys are the snake_case ones the API sends and accepts.
export type Collection = Schemas["CollectionResponse"]
export type ListingsResult = OperationResponse<"list_listings_collection_all">
export type ListParams = OperationQueryParams<"list_collections">
