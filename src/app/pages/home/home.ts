import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero';
import { AboutComponent } from '../../components/about/about';
import { ExperiencesComponent } from '../../components/experiences/experiences';
import { BudgetComponent } from '../../components/budget/budget';
import { ExpertAdviceComponent } from '../../components/expert-advice/expert-advice';
import { FaqComponent } from '../../components/faq/faq';
import { CtaComponent } from '../../components/cta/cta';
import { FooterComponent } from '../../components/footer/footer';
import { ScrollRevealDirective } from '../../directives/scroll-reveal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    ExperiencesComponent,
    BudgetComponent,
    ExpertAdviceComponent,
    FaqComponent,
    CtaComponent,
    FooterComponent,
    ScrollRevealDirective
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

}
