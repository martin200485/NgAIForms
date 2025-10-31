import { Injectable } from '@angular/core';
import localforage from 'localforage';
import { findIndex } from 'rxjs';

interface FieldEntry {
  value: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class FormCacheService {
  private store = localforage.createInstance({
    name: 'NgAIFormsCache'
  });

  async set(key: string, value: any) {
    await this.store.setItem(key, value);
  }

  async get(key: string) {
    return await this.store.getItem(key);
  }

  async has(key: string): Promise<boolean> {
    const value = await this.store.getItem(key);
    return value !== null && value !== undefined;
  }

  async clear() {
    await this.store.clear();
  }

  async addSuggestion(fieldKey: string, suggestion: string) {
    // Tipamos el array como FieldEntry[]
    let list: FieldEntry[] = (await this.store.getItem<FieldEntry[]>(fieldKey)) || [];

    const index = list.findIndex(x => x.value === suggestion);
    if (index > -1) {
      list[index].count++;
    } else {
      list.push({ value: suggestion, count: 1 });
    }

    // Ordenar por frecuencia descendente
    list.sort((a, b) => b.count - a.count);

    await this.store.setItem(fieldKey, list);
  }

  async getSuggestions(fieldKey: string): Promise<string[]> {
    const list: FieldEntry[] = (await this.store.getItem<FieldEntry[]>(fieldKey)) || [];
    console.log('SUGGESTIONS', list);
    return list.map(x => x.value);
  }
}
