import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { trigger, transition, style, query, animate } from '@angular/animations';
import { LegalappWarmupService } from './core/services/legalapp-warmup.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    trigger('routeFadeSlide', [
      transition('* <=> *', [

        query(':enter, :leave', [
          style({
            position: 'absolute',
            width: '100%',
            top: 0,
            left: 0
          })
        ], { optional: true }),

        query(':enter', [
          style({
            opacity: 0,
            transform: 'translateY(25px)'
          })
        ], { optional: true }),

        query(':leave', [
          animate('380ms ease-out', style({
            opacity: 0,
            transform: 'translateY(-20px)'
          }))
        ], { optional: true }),

        query(':enter', [
          animate('420ms ease-out', style({
            opacity: 1,
            transform: 'translateY(0)'
          }))
        ], { optional: true })

      ])
    ])
  ]
})
export class AppComponent implements OnInit {

  private warmupStarted = false;

  constructor(private legalappWarmupService: LegalappWarmupService) {}

  ngOnInit(): void {
    if (this.warmupStarted) return;
    this.warmupStarted = true;

    this.legalappWarmupService.warmupSilencioso().catch(() => {
      // silencioso a propósito
    });
  }

  prepareRoute(outlet: RouterOutlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}