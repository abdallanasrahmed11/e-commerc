import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layouts/navbar/navbar.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  standalone: true,               // مهم
  imports: [RouterOutlet, NavbarComponent, FooterComponent , NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']        // صححت هنا
})
export class App {
  protected readonly title = signal('ecommerce');
}