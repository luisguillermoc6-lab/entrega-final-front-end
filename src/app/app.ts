import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router'; // <--- Asegúrate de que esté esta línea

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink], // <--- Y que ambos estén aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'entrega-final-front-end';
}