import type { ProviderSettings } from '../features/ai/provider'
interface OwnerConfig extends ProviderSettings { embeddingEndpoint: string; embeddingModel: string; embeddingKey: string }
declare const __OWNER_AI_CONFIG__: OwnerConfig
export const ownerAI: Readonly<OwnerConfig> = Object.freeze(__OWNER_AI_CONFIG__)
export const chatAvailable = Boolean(ownerAI.key && ownerAI.model && ownerAI.endpoint.startsWith('https://'))
export const embeddingsAvailable = Boolean(ownerAI.embeddingKey && ownerAI.embeddingModel && ownerAI.embeddingEndpoint.startsWith('https://'))
