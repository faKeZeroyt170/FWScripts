
import { Component } from '@angular/core';

@Component({
  selector: 'app-legal',
  standalone: true,
  template: `
    <div class="max-w-3xl mx-auto px-4 py-12 prose prose-invert">
      <h1>Rechtliche Hinweise</h1>
      <p>Dies ist eine Demo-Applikation.</p>
      
      <h2>Impressum</h2>
      <p>
        FWScripts Gaming<br>
        Musterstraße 123<br>
        12345 Berlin<br>
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>Email: support@fwscripts-demo.com</p>

      <h2>Datenschutzerklärung</h2>
      <p>Wir speichern Daten nur lokal in Ihrem Browser (LocalStorage).</p>
    </div>
  `
})
export class LegalComponent {}
