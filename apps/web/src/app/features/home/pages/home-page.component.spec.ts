import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home-page.component';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('links the hero food menu button to the food menu page', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const foodMenuButton = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('.hero .button'),
    ).find((link) => link.textContent?.trim() === 'View the food menu');

    expect(foodMenuButton).toBeDefined();
    expect(foodMenuButton?.getAttribute('href')).toBe('/menu');
  });

  it('displays the portrait food image with matching intrinsic dimensions', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const image = root.querySelector<HTMLImageElement>('.split-image img');

    expect(image?.getAttribute('src')).toBe('/images/home/food_20261128.webp');
    expect(image?.getAttribute('width')).toBe('1650');
    expect(image?.getAttribute('height')).toBe('2043');
  });

  it('displays ABV and IBU for each featured beer that provides them', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const stats = root.querySelectorAll<HTMLElement>('.beer-stats');

    expect(stats).toHaveLength(3);
    expect(stats[0]?.textContent).toContain('ABV');
    expect(stats[0]?.textContent).toContain('5.9%');
    expect(stats[0]?.textContent).toContain('IBU');
    expect(stats[0]?.textContent).toContain('20');
    expect(stats[2]?.textContent).toContain('4.3%');
    expect(stats[2]?.textContent).toContain('10');
  });

  it('provides controls to move through the horizontal beer carousel', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const carousel = root.querySelector<HTMLElement>('.beer-grid');
    const slides = Array.from(root.querySelectorAll<HTMLElement>('.beer-card'));
    const firstSlide = carousel?.firstElementChild as HTMLElement | null;
    const next = firstSlide?.querySelector<HTMLButtonElement>('[aria-label="Show next beer"]');
    const scrollBy = vi.fn();

    expect(carousel).not.toBeNull();
    expect(firstSlide).not.toBeNull();
    expect(slides).toHaveLength(3);
    Object.defineProperty(firstSlide, 'offsetWidth', { value: 1000 });
    carousel!.scrollBy = scrollBy;

    expect(slides[0]?.querySelector('[aria-label="Show previous beer"]')).toBeNull();
    expect(slides[0]?.querySelector('[aria-label="Show next beer"]')).not.toBeNull();
    expect(slides[1]?.querySelector('[aria-label="Show previous beer"]')).not.toBeNull();
    expect(slides[1]?.querySelector('[aria-label="Show next beer"]')).not.toBeNull();
    expect(slides[2]?.querySelector('[aria-label="Show previous beer"]')).not.toBeNull();
    expect(slides[2]?.querySelector('[aria-label="Show next beer"]')).toBeNull();
    expect(firstSlide?.querySelector('.beer-carousel-controls')).toBe(
      firstSlide?.querySelector('.beer-art .beer-carousel-controls'),
    );

    next?.click();

    expect(scrollBy).toHaveBeenNthCalledWith(1, { left: 1000, behavior: 'smooth' });
  });

  it('includes the event space section after the menu and beer sections', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const eventSection = root.querySelector('lsb-event-space-section .event-space');
    const beerSection = root.querySelector('.section--deep');
    const menuSection = root.querySelector('.split-feature');

    expect(eventSection).not.toBeNull();
    expect(beerSection).not.toBeNull();
    expect(menuSection).not.toBeNull();
    expect(
      (beerSection?.compareDocumentPosition(eventSection as HTMLElement) ?? 0) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(
      (menuSection?.compareDocumentPosition(eventSection as HTMLElement) ?? 0) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(
      eventSection?.querySelector<HTMLAnchorElement>('.event-space__cta a')?.getAttribute('href'),
    ).toBe('/contact');
  });

  it('places Trivia Tuesday immediately after the event space with the confirmed details', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const eventSpace = root.querySelector<HTMLElement>('lsb-event-space-section');
    const trivia = root.querySelector<HTMLElement>('lsb-trivia-tuesday-section');

    expect(eventSpace).not.toBeNull();
    expect(trivia).not.toBeNull();
    expect(eventSpace?.nextElementSibling).toBe(trivia);
    expect(trivia?.textContent).toContain('Trivia Tuesday at Last Stop!');
    expect(trivia?.textContent).toContain('Every Tuesday');
    expect(trivia?.textContent).toContain('7:00 PM – 9:00 PM');
    expect(trivia?.textContent).toContain('Presented by');
    expect(trivia?.textContent).toContain('Salvato Music and Entertainment');
    const presenterLink = trivia?.querySelector<HTMLAnchorElement>('.trivia-tuesday__presenter a');
    expect(presenterLink?.getAttribute('href')).toBe(
      'https://www.facebook.com/p/Salvato-Music-and-Entertainment-100089698987782/',
    );
    expect(presenterLink?.getAttribute('target')).toBe('_blank');
    expect(presenterLink?.getAttribute('rel')).toContain('noopener');
    expect(trivia?.textContent).toContain('Last Stop Brewing');
  });

  it('places live original music immediately after Trivia Tuesday with the recurring schedule', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const trivia = root.querySelector<HTMLElement>('lsb-trivia-tuesday-section');
    const liveMusic = root.querySelector<HTMLElement>('lsb-live-original-music-section');

    expect(trivia).not.toBeNull();
    expect(liveMusic).not.toBeNull();
    expect(trivia?.nextElementSibling).toBe(liveMusic);
    expect(liveMusic?.textContent).toContain('Every Saturday Night');
    expect(liveMusic?.textContent).toContain('Saturday Nights. Live Original Music.');
    expect(liveMusic?.querySelector('.live-music__details')).toBeNull();
  });
});
