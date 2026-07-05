import { getCreativeGenerationSettings, getCreativeModel, getSummaryGenerationSettings, getSummaryModel, type GenerationSettings } from '../modelSettings.js'
import { callLlmModel } from '../llmClient.js'

async function callOllamaModel(
  messages: Array<{ role: string; content: string }>,
  model: string,
  settings: GenerationSettings,
): Promise<string> {
  return callLlmModel(messages, {
    model,
    settings,
    mode: 'local',
  })
}

export async function callCreativeTreatmentModel(
  messages: Array<{ role: string; content: string }>,
  model = getCreativeModel(),
  settings = getCreativeGenerationSettings(),
): Promise<{ text: string; model: string }> {
  const text = await callOllamaModel(messages, model, settings)
  return { text, model }
}

export async function callSummaryPolishModel(
  messages: Array<{ role: string; content: string }>,
  model = getSummaryModel(),
): Promise<{ text: string; model: string }> {
  const text = await callOllamaModel(messages, model, getSummaryGenerationSettings())
  return { text, model }
}
