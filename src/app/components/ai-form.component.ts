// Envoltorio del formulario Angular.
// Interactúa con servicios y decoradores para generar dinámicamente los campos.
// Exposición de eventos (submit, cambios de valor, sugerencias) vía Outputs.

import { Component, Input } from "@angular/core";
import { AiSuggesterService } from "../services/ai-suggester.service";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgFor } from "@angular/common";
import { AiFieldComponent } from "./ai-fleld.component";
import { FormCacheService } from "../services/form-cache.service";
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-ai-form',
  standalone: true,
  imports: [NgFor, ReactiveFormsModule, FormsModule, AiFieldComponent, MatButtonModule],
  providers: [FormControl],
  template: `
    <div style="background-color: lightblue; border-radius: 1em; padding: 1em; display: flex;">
      <h6>Borrar sugerencias de cache</h6>
      <button mat-raised-button color="primary" (click)="cleanCache()">Limpiar</button>
    </div>
    <form [formGroup]="form" style="margin-top: 2rem;">
      <ng-container *ngFor="let key of fieldKeys">
        <ng-ai-field 
          style="margin-left: 1em;"
          [label]="key"
          [control]="getControl(key)"
          [suggestions]="suggestions[key] || []"
          (valueChange)="onValueChange(key, $event)">
        </ng-ai-field>
      </ng-container>
    </form>
  `,
  styles: [`
  `]
})
export class AIFormComponent {
  @Input() fields: string[] = [];
  form: FormGroup = new FormGroup({});
  suggestions: { [key: string]: string[] } = {};
  fieldKeys: string[] = [];

  constructor(
    private aiService: AiSuggesterService,
    private formCache: FormCacheService
    ) {}

  async ngOnInit() {
    this.fieldKeys = this.fields;
    this.fields.forEach(f => this.form.addControl(f, new FormControl('')));
    for (let f of this.fields) {
      const cached = await this.formCache.getSuggestions(f);
      if (cached.length) {
        console.log('SUGGESTIONS', cached);
        this.suggestions[f] = cached;
      } else {
        console.log('NO SUGGESTIONS');
        this.suggestions[f] = await this.aiService.getSuggestions(f, {});
      }
    }
  }

  async onValueChange(key: string, value: string) {
    console.log(`Field ${key} changed to ${value}`);
    await this.formCache.addSuggestion(key, value);
  }

  getControl(key: string): FormControl {
    return this.form.get(key) as FormControl;
  }

  cleanCache() {
    this.formCache.clear();
  }
}