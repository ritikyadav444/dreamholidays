import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Mountain, Map, Camera } from 'lucide-angular';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './experiences.html',
  styleUrl: './experiences.css'
})
export class ExperiencesComponent {
  readonly Mountain = Mountain;
  readonly Map = Map;
  readonly Camera = Camera;

  experiences = [
    {
      title: 'Alpine Adventure',
      desc: 'Experience the thrill of the Swiss Alps with guided hiking and luxury mountain retreats.',
      icon: Mountain,
      img: '/images/legacy_mountain.png'
    },
    {
      title: 'Cultural Journey',
      desc: 'Immerse yourself in the rich history and vibrant cultures of European cityscapes.',
      icon: Map,
      img: '/images/legacy_traveler.png'
    },
    {
      title: 'Photography Escape',
      desc: 'Capture breathtaking landscapes and hidden gems with our expert photography tours.',
      icon: Camera,
      img: '/images/hero_beach.png'
    }
  ];
}
