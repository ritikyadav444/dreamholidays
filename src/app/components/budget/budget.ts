import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Wallet, Plane, Palmtree, MapPin } from 'lucide-angular';

@Component({
    selector: 'app-budget',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    templateUrl: './budget.html',
    styleUrl: './budget.css'
})
export class BudgetComponent {
    readonly Wallet = Wallet;
    readonly Plane = Plane;
    readonly Palmtree = Palmtree;
    readonly MapPin = MapPin;

    options = [
        { title: 'Value Getaways', price: 'Under $1500', icon: Wallet, desc: 'Quality experiences that don\'t break the bank.' },
        { title: 'Sky-High Comfort', price: 'Flights Included', icon: Plane, desc: 'Premium air travel paired with curated stays.' },
        { title: 'Tropical Bliss', price: 'All-Inclusive', icon: Palmtree, desc: 'Worry-free holidays with everything covered.' },
        { title: 'Hidden Gems', price: 'Bespoke Tours', icon: MapPin, desc: 'Unique locations off the beaten path.' }
    ];
}
