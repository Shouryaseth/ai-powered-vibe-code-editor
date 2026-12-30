import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  standalone: true,
  template: `
    <main style="font-family: sans-serif; padding: 2rem; text-align: center;">
      <h1>VibeCode Angular Playground</h1>
      <button (click)="count = count + 1">Count is {{ count }}</button>
    </main>
  `,
})
export class AppComponent {
  count = 0;
}
