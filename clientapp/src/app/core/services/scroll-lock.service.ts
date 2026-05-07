import { Injectable } from '@angular/core';

type ScrollLockSnapshot = {
  htmlOverflow: string;
  htmlOverscrollBehavior: string;
  bodyOverflow: string;
  bodyPosition: string;
  bodyTop: string;
  bodyLeft: string;
  bodyRight: string;
  bodyWidth: string;
  bodyPaddingRight: string;
  bodyOverscrollBehavior: string;
  scrollY: number;
};

@Injectable({
  providedIn: 'root'
})
export class ScrollLockService {
  private lockCount = 0;
  private snapshot: ScrollLockSnapshot | null = null;

  private touchStartX = 0;
  private touchStartY = 0;
  private listenersActive = false;

  /*
    Compatibilidad:
    - data-scroll-lock-allow   => permiso legacy vertical. Lo usa Express actualmente.
    - data-scroll-lock-allow-y => permiso explícito vertical.
    - data-scroll-lock-allow-x => permiso explícito horizontal.
  */
  private readonly legacyAllowedSelector = '[data-scroll-lock-allow]';
  private readonly allowedYSelector = '[data-scroll-lock-allow-y]';
  private readonly allowedXSelector = '[data-scroll-lock-allow-x]';

  private readonly wheelHandler = (event: WheelEvent) => {
    if (!this.shouldAllowScroll(event.target, event.deltaX, event.deltaY)) {
      event.preventDefault();
    }
  };

  private readonly touchStartHandler = (event: TouchEvent) => {
    if (event.touches.length > 0) {
      this.touchStartX = event.touches[0].clientX;
      this.touchStartY = event.touches[0].clientY;
    }
  };

  private readonly touchMoveHandler = (event: TouchEvent) => {
    if (event.touches.length === 0) return;

    const currentX = event.touches[0].clientX;
    const currentY = event.touches[0].clientY;

    const deltaX = this.touchStartX - currentX;
    const deltaY = this.touchStartY - currentY;

    if (!this.shouldAllowScroll(event.target, deltaX, deltaY)) {
      event.preventDefault();
    }
  };

  private readonly keydownHandler = (event: KeyboardEvent) => {
    if (this.isEditableTarget(event.target)) return;

    const deltaY = this.getKeyboardDelta(event);
    if (deltaY === null) return;

    if (!this.shouldAllowVerticalScroll(event.target, deltaY)) {
      event.preventDefault();
    }
  };

  lock(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    if (this.lockCount === 0) {
      this.applyLock();
    }

    this.lockCount++;
  }

  unlock(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    if (this.lockCount <= 0) {
      this.lockCount = 0;
      this.restore();
      return;
    }

    this.lockCount--;

    if (this.lockCount === 0) {
      this.restore();
    }
  }

  clear(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    this.lockCount = 0;
    this.restore();
  }

  private applyLock(): void {
    const html = document.documentElement;
    const body = document.body;

    const scrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);

    this.snapshot = {
      htmlOverflow: html.style.overflow,
      htmlOverscrollBehavior: html.style.overscrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyPaddingRight: body.style.paddingRight,
      bodyOverscrollBehavior: body.style.overscrollBehavior,
      scrollY
    };

    html.classList.add('no-scroll');
    body.classList.add('no-scroll');

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';

    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    this.addListeners();
  }

  private restore(): void {
    const html = document.documentElement;
    const body = document.body;

    this.removeListeners();

    html.classList.remove('no-scroll');
    body.classList.remove('no-scroll');

    const restoreY = this.snapshot?.scrollY ?? Math.max(0, window.scrollY || window.pageYOffset || 0);

    if (this.snapshot) {
      html.style.overflow = this.snapshot.htmlOverflow;
      html.style.overscrollBehavior = this.snapshot.htmlOverscrollBehavior;

      body.style.overflow = this.snapshot.bodyOverflow;
      body.style.position = this.snapshot.bodyPosition;
      body.style.top = this.snapshot.bodyTop;
      body.style.left = this.snapshot.bodyLeft;
      body.style.right = this.snapshot.bodyRight;
      body.style.width = this.snapshot.bodyWidth;
      body.style.paddingRight = this.snapshot.bodyPaddingRight;
      body.style.overscrollBehavior = this.snapshot.bodyOverscrollBehavior;
    } else {
      html.style.overflow = '';
      html.style.overscrollBehavior = '';

      body.style.overflow = '';
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      body.style.paddingRight = '';
      body.style.overscrollBehavior = '';
    }

    this.snapshot = null;
    this.touchStartX = 0;
    this.touchStartY = 0;

    requestAnimationFrame(() => {
      window.scrollTo(0, restoreY);
    });
  }

  private addListeners(): void {
    if (this.listenersActive) return;

    window.addEventListener('wheel', this.wheelHandler, { passive: false, capture: true });
    window.addEventListener('touchstart', this.touchStartHandler, { passive: true, capture: true });
    window.addEventListener('touchmove', this.touchMoveHandler, { passive: false, capture: true });
    window.addEventListener('keydown', this.keydownHandler, { passive: false, capture: true });

    this.listenersActive = true;
  }

  private removeListeners(): void {
    if (!this.listenersActive) return;

    window.removeEventListener('wheel', this.wheelHandler, true);
    window.removeEventListener('touchstart', this.touchStartHandler, true);
    window.removeEventListener('touchmove', this.touchMoveHandler, true);
    window.removeEventListener('keydown', this.keydownHandler, true);

    this.listenersActive = false;
  }

  private shouldAllowScroll(
    target: EventTarget | null,
    deltaX: number,
    deltaY: number
  ): boolean {
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (absX === 0 && absY === 0) {
      return true;
    }

    if (absX > absY) {
      return this.shouldAllowHorizontalScroll(target, deltaX);
    }

    return this.shouldAllowVerticalScroll(target, deltaY);
  }

  private shouldAllowVerticalScroll(target: EventTarget | null, deltaY: number): boolean {
    const scrollables = this.findAllowedScrollables(target, 'y');

    if (scrollables.length === 0) {
      return false;
    }

    return scrollables.some(element => this.canScrollY(element, deltaY));
  }

  private shouldAllowHorizontalScroll(target: EventTarget | null, deltaX: number): boolean {
    const scrollables = this.findAllowedScrollables(target, 'x');

    if (scrollables.length === 0) {
      return false;
    }

    return scrollables.some(element => this.canScrollX(element, deltaX));
  }

  private findAllowedScrollables(target: EventTarget | null, axis: 'x' | 'y'): HTMLElement[] {
    if (!(target instanceof Element)) return [];

    const scrollables: HTMLElement[] = [];
    let current: Element | null = target;

    while (current) {
      if (current instanceof HTMLElement) {
        const allowsLegacy = current.matches(this.legacyAllowedSelector);
        const allowsY = current.matches(this.allowedYSelector);
        const allowsX = current.matches(this.allowedXSelector);

        if (axis === 'y' && (allowsLegacy || allowsY)) {
          scrollables.push(current);
        }

        if (axis === 'x' && allowsX) {
          scrollables.push(current);
        }
      }

      current = current.parentElement;
    }

    return scrollables;
  }

  private canScrollY(element: HTMLElement, deltaY: number): boolean {
    if (deltaY === 0) return true;

    const maxScrollTop = element.scrollHeight - element.clientHeight;

    if (maxScrollTop <= 1) return false;

    if (deltaY > 0) {
      return element.scrollTop < maxScrollTop - 1;
    }

    return element.scrollTop > 1;
  }

  private canScrollX(element: HTMLElement, deltaX: number): boolean {
    if (deltaX === 0) return true;

    const maxScrollLeft = element.scrollWidth - element.clientWidth;

    if (maxScrollLeft <= 1) return false;

    if (deltaX > 0) {
      return element.scrollLeft < maxScrollLeft - 1;
    }

    return element.scrollLeft > 1;
  }

  private getKeyboardDelta(event: KeyboardEvent): number | null {
    switch (event.key) {
      case 'ArrowDown':
        return 40;
      case 'ArrowUp':
        return -40;
      case 'PageDown':
        return window.innerHeight * 0.9;
      case 'PageUp':
        return -window.innerHeight * 0.9;
      case 'Home':
        return -999999;
      case 'End':
        return 999999;
      default:
        return null;
    }
  }

  private isEditableTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;

    const tag = target.tagName;

    return (
      target.isContentEditable ||
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT'
    );
  }
}