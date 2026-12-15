import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3515 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeParticipant = defineObject({
  apiName: "TradeParticipant",
  displayName: "Trade Participant",
  pluralDisplayName: "Trade Participants",
  description: "An entity (generator, consumer, or both) registered on the electricity exchange platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantName: str(),
    participantRole: str(),
    registrationTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyTradeOrder = defineObject({
  apiName: "EnergyTradeOrder",
  displayName: "Energy Trade Order",
  pluralDisplayName: "Energy Trade Orders",
  description: "A buy or sell order for electricity placed by a trade participant on the exchange.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderDirection: str(),
    quantityKwh: dbl(),
    pricePerKwh: dbl(),
    orderTimestamp: ts(),
    isFilled: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketConductGovernor = defineObject({
  apiName: "MarketConductGovernor",
  displayName: "Market Conduct Governor",
  pluralDisplayName: "Market Conduct Governors",
  description: "The governance actor responsible for monitoring market conduct and enforcing trading rules.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    enforcementLevel: str(),
    lastReviewTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeteringRecord = defineObject({
  apiName: "MeteringRecord",
  displayName: "Metering Record",
  pluralDisplayName: "Metering Records",
  description: "A metering data point capturing electricity generation or consumption by a participant.",
  primaryKeyPropertyApiName: "meteringId",
  titlePropertyApiName: "meteringId",
  implementsInterfaces: interfaceMapping,
  properties: {
    meteringId: str(),
    meterType: str(),
    kwhValue: dbl(),
    readingTimestamp: ts(),
    isCalibrated: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording a trade event or governance action.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    eventPayload: str(),
    isImmutable: bool(),
    governorId: str(),
    meteringId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchingEngineSession = defineObject({
  apiName: "MatchingEngineSession",
  displayName: "Matching Engine Session",
  pluralDisplayName: "Matching Engine Sessions",
  description: "A session of the matching engine that pairs buy and sell orders for electricity.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    sessionStartTimestamp: ts(),
    sessionEndTimestamp: ts(),
    totalMatchedKwh: dbl(),
    isSettled: bool(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParticipantOrders = defineLink({
  apiName: "participantOrders",
  one: {
    object: objTradeParticipant,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergyTradeOrder,
    metadata: {
      apiName: "participant",
      displayName: "participant",
      pluralDisplayName: "participant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderMatchedInSession = defineLink({
  apiName: "orderMatchedInSession",
  one: {
    object: objEnergyTradeOrder,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchingEngineSession,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkParticipantMeteringRecords = defineLink({
  apiName: "participantMeteringRecords",
  one: {
    object: objTradeParticipant,
    metadata: {
      apiName: "meteringRecords",
      displayName: "meteringRecords",
      pluralDisplayName: "meteringRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeteringRecord,
    metadata: {
      apiName: "participant",
      displayName: "participant",
      pluralDisplayName: "participant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorAuditedEntries = defineLink({
  apiName: "governorAuditedEntries",
  one: {
    object: objMarketConductGovernor,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkMeteringRecordLedgerEntry = defineLink({
  apiName: "meteringRecordLedgerEntry",
  one: {
    object: objMeteringRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "meteringRecord",
      displayName: "meteringRecord",
      pluralDisplayName: "meteringRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "meteringId",
});

export const actionRegisterTradeParticipant = defineCreateObjectAction({
  objectType: objTradeParticipant,
  apiName: "register-trade-participant",
  displayName: "Register Trade Participant",
  description: "Registers a new participant (generator, consumer, or both) on the electricity exchange.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    participantName: reqStr(),
    participantRole: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceEnergyTradeOrder = defineCreateObjectAction({
  objectType: objEnergyTradeOrder,
  apiName: "place-energy-trade-order",
  displayName: "Place Energy Trade Order",
  description: "Places a buy or sell order for electricity on the exchange.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderDirection: reqStr(),
    quantityKwh: reqDbl(),
    pricePerKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeteringReading = defineCreateObjectAction({
  objectType: objMeteringRecord,
  apiName: "record-metering-reading",
  displayName: "Record Metering Reading",
  description: "Records a new metering data point for a participant's generation or consumption.",
  status: "active",
  parameterConfiguration: {
    meteringId: reqStr(),
    meterType: reqStr(),
    kwhValue: reqDbl(),
    readingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceMarketConduct = defineCreateObjectAction({
  objectType: objMarketConductGovernor,
  apiName: "enforce-market-conduct",
  displayName: "Enforce Market Conduct",
  description: "Triggers a conduct review and applies enforcement action against a participant.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    enforcementLevel: reqStr(),
    lastReviewTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleMatchingSession = defineCreateObjectAction({
  objectType: objMatchingEngineSession,
  apiName: "settle-matching-session",
  displayName: "Settle Matching Session",
  description: "Finalizes and settles a matching engine session, computing financial obligations.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    sessionStartTimestamp: reqTs(),
    sessionEndTimestamp: reqTs(),
    totalMatchedKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    eventPayload: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
