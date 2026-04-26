import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent {
  // Esta es la función que lanza la alerta
  enviarMensaje() {
    alert('¡Gracias por contactarnos! El tutor John Olarte o nuestro equipo te responderán pronto.');
  }
}