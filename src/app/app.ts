import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LucideAngularModule, Home, Search, Book, User } from 'lucide-angular';
import { HeaderComponent } from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, LucideAngularModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  protected readonly title = signal('dream-holidays');
  readonly Home = Home;
  readonly Search = Search;
  readonly Book = Book;
  readonly User = User;
}
