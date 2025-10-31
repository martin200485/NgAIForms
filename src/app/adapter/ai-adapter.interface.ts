export interface AiAdapter {
  getSuggestions(field: string, context: Record<string, any>): Promise<string[]>;
}
