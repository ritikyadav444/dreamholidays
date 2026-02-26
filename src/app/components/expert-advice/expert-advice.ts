import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ChevronRight } from 'lucide-angular';

@Component({
    selector: 'app-expert-advice',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    templateUrl: './expert-advice.html',
    styleUrl: './expert-advice.css'
})
export class ExpertAdviceComponent {
    readonly ChevronRight = ChevronRight;

    articles = [
        { title: 'Packing Tips for Your Next Escapes', category: 'Photography', img: '/images/legacy_hotel.png' },
        { title: 'Safety Secrets for Solo Travel', category: 'General advice', img: '/images/legacy_mountain.png' },
        { title: 'Discover the Non-Stress Destination', category: 'Accommodations', img: '/images/experience_adventure_1.png' }
    ];
}
