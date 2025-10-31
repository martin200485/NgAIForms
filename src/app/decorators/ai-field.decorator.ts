export interface AIFieldOptions {
  model?: string;
  role?: string;
  freqPriority?: boolean;
}

export function AIField(options: AIFieldOptions = {}) {
  return function(target: any, propertyKey: string) {
    if (!target.__aiFields) target.__aiFields = {};
    target.__aiFields[propertyKey] = options;
  };
}
