import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Plus, Minus } from 'lucide-angular';

@Component({
    selector: 'app-faq',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    templateUrl: './faq.html',
    styleUrl: './faq.css'
})
export class FaqComponent {
    readonly Plus = Plus;
    readonly Minus = Minus;

    faqs = [
        { q: 'Can I cancel my trip after booking?', a: 'Yes, we offer flexible cancellation policies. Depending on the package, you can cancel up to 14 days before your departure for a full refund.', open: false },
        { q: 'Is travel insurance included?', a: 'We highly recommend travel insurance. While it is not included in our base packages, we offer comprehensive add-on plans for your peace of mind.', open: false },
        { q: 'What is the best time to visit Italy?', a: 'The best time for Italy is usually late spring (May-June) or early autumn (September-October), where the weather is pleasant and the crowds are smaller.', open: false }
    ];

    toggleFaq(index: number) {
        this.faqs[index].open = !this.faqs[index].open;
    }
}
