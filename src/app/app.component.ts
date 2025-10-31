import { Component } from '@angular/core';
import { AIFormComponent } from './components/ai-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AIFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ng-ai-forms';
  formFields: string[] = ['nombreCliente', 'ciudad', 'producto'];
}
