export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3515" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.peertopeerelectricitytrade" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3515" as const;
export const ONTOLOGY_DISPLAY_NAME = "Peer-to-Peer Electricity Trade Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 class 3515 — a peer-to-peer electricity exchange where any qualified operator can let members trade their own power with each other." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/peer-to-peer-electricity-trade-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeParticipant": "entityId",
  "EnergyTradeOrder": "orderId",
  "MarketConductGovernor": "governorId",
  "MeteringRecord": "meteringId",
  "AuditLedgerEntry": "ledgerEntryId",
  "MatchingEngineSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "register-trade-participant": {
    "objectType": "TradeParticipant",
    "primaryKey": "entityId"
  },
  "place-energy-trade-order": {
    "objectType": "EnergyTradeOrder",
    "primaryKey": "orderId"
  },
  "record-metering-reading": {
    "objectType": "MeteringRecord",
    "primaryKey": "meteringId"
  },
  "enforce-market-conduct": {
    "objectType": "MarketConductGovernor",
    "primaryKey": "governorId"
  },
  "settle-matching-session": {
    "objectType": "MatchingEngineSession",
    "primaryKey": "sessionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
