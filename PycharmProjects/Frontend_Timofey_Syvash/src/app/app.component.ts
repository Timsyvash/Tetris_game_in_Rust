import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div style="text-align: center; padding: 2rem;">
      <h1>Frontend Timofey Syvash</h1>
      <p>Angular проект успішно працює!</p>
    </div>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {}