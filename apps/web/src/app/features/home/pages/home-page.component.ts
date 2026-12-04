import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import type { ElementRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { homeContent } from '../data-access/home-content';
import { CtaPanel } from '../../../shared/components/cta-panel.component';
import { SectionHeading } from '../../../shared/components/section-heading.component';
import { EventSpaceSection } from '../components/event-space-section.component';
import { LiveOriginalMusicSection } from '../components/live-original-music-section.component';
import { TriviaTuesdaySection } from '../components/trivia-tuesday-section.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'lsb-home-page',
  imports: [
    CtaPanel,
    EventSpaceSection,
    LiveOriginalMusicSection,
    RouterLink,
    SectionHeading,
    TriviaTuesdaySection,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePage {
  private readonly beerCarousel = viewChild.required<ElementRef<HTMLElement>>('beerCarousel');
  protected readonly content = homeContent;

  protected showPreviousBeer(): void {
    this.scrollBeer(-1);
  }

  protected showNextBeer(): void {
    this.scrollBeer(1);
  }

  private scrollBeer(direction: -1 | 1): void {
    const carousel = this.beerCarousel().nativeElement;
    const slide = carousel.firstElementChild as HTMLElement | null;
    const slideWidth = slide?.offsetWidth || carousel.clientWidth;
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;

    carousel.scrollBy({
      left: direction * (slideWidth + gap),
      behavior: 'smooth',
    });
  }
}
