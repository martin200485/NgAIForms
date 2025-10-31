import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ng-ai-field',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
  ],
  template: `
    <mat-form-field appearance="fill">
      <mat-label>{{ label }}</mat-label>
      <input 
        matInput 
        [formControl]="control" 
        [matAutocomplete]="auto"
        (blur)="onBlur()" />
      <mat-autocomplete #auto="matAutocomplete">
        <mat-option *ngFor="let option of suggestions" [value]="option">
          {{ option }}
        </mat-option>
      </mat-autocomplete>
    </mat-form-field>
  `,
})
export class AiFieldComponent {
  @Input() label: string = '';
  @Input() control!: FormControl;
  @Input() suggestions: string[] = [];
  @Output() valueChange = new EventEmitter<string>();

  ngOnInit() {
    if (!this.suggestions) {
      this.suggestions = [];
    }
  }

  onBlur() {
    const value = this.control.value?.trim()
    if (value) {
      this.valueChange.emit(value);
    }
  }
}
