// Consulta a API de IA (Azure OpenAI / HuggingFace / Llama).
// Genera sugerencias autocompletadas para cada campo.
// Recibe contexto del form y rol del usuario.

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AiAdapter } from '../adapter/ai-adapter.interface';

@Injectable({
  providedIn: 'root'
})
export class AiSuggesterService implements AiAdapter{

  constructor(private http: HttpClient) {}
  private readonly apiKey = "";
  private apiUrl = 'https://api.openai.com/v1/chat/completions';
  
  async getSuggestions(field: string, context: Record<string, any>): Promise<string[]> {
    const body = {
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Sos un asistente útil que sugiere valores para formularios.',
        },
        {
          role: 'user',
          content: `Sugerí posibles valores para el campo "${field}" considerando este contexto: ${JSON.stringify(context)}.`,
        },
      ],
    };

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error('Error en OpenAI:', await response.text());
      return [];
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content ?? '';

    return text.split(',').map((s: string) => s.trim());
  }

  getMock(field) {
    const mockSuggestions: { [key: string]: string[] } = {
      nombreCliente: ['ACME', 'Globex', 'Umbrella'],
      ciudad: ['Buenos Aires', 'Córdoba', 'Rosario'],
      producto: ['Nafta', 'Diesel', 'Kerosene']
    };
    return mockSuggestions[field] || [];
  }
}
