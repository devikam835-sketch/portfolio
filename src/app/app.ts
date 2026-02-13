import { Component, HostListener } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],   // ✅ THIS IS THE KEY FIX
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  pages = [
    '/',
    '/about',
    '/skills',
    '/projects',
    '/resume',
    '/certifications',
    '/contact'
  ];

  constructor(private router: Router) {}

  private getCurrentIndex(): number {
    return this.pages.indexOf(this.router.url);
  }

  nextPage() {
    const i = this.getCurrentIndex();
    if (i < this.pages.length - 1) {
      this.router.navigateByUrl(this.pages[i + 1]);
    }
  }

  prevPage() {
    const i = this.getCurrentIndex();
    if (i > 0) {
      this.router.navigateByUrl(this.pages[i - 1]);
    }
  }

  // Keyboard navigation
  @HostListener('window:keydown', ['$event'])
  onKey(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') this.nextPage();
    if (event.key === 'ArrowLeft') this.prevPage();
  }
}
