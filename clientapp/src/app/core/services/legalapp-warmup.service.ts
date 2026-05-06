import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LegalappWarmupService {
  private readonly baseUrl = 'https://legalapp-demo.onrender.com';

  private inflight?: Promise<boolean>;
  private lastSuccessAt = 0;

  // Mantiene útil la sesión de demo durante la navegación real del usuario
  private readonly cacheMs = 4 * 60 * 1000;

  // El navegador puede esperar más, pero el backend sigue limitando su propio warmup
  private readonly browserRequestTimeoutMs = 95_000;
  private readonly backendWaitTimeoutMs = 30_000;

  private readonly maxAttempts = 2;
  private keepAliveTimer: ReturnType<typeof setInterval> | null = null;

  async warmupSilencioso(force = false): Promise<boolean> {
    const now = Date.now();

    if (!force && now - this.lastSuccessAt < this.cacheMs) {
      return true;
    }

    // Nunca duplicar warmups caros
    if (this.inflight) {
      return this.inflight;
    }

    this.inflight = this.runWarmup().finally(() => {
      this.inflight = undefined;
    });

    return this.inflight;
  }

  async warmupVisible(force = false): Promise<boolean> {
    return this.warmupSilencioso(force);
  }

  precalentar(): void {
    void this.warmupSilencioso().catch(() => {
      // silencioso a propósito
    });
  }

  startKeepAlive(): void {
    if (typeof window === 'undefined' || this.keepAliveTimer) return;

    this.keepAliveTimer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;

      void this.warmupSilencioso(true).catch(() => {
        // silencioso a propósito
      });
    }, 4 * 60 * 1000);
  }

  stopKeepAlive(): void {
    if (!this.keepAliveTimer) return;
    clearInterval(this.keepAliveTimer);
    this.keepAliveTimer = null;
  }

  private async runWarmup(): Promise<boolean> {
    for (let attempt = 1; attempt <= this.maxAttempts; attempt++) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.browserRequestTimeoutMs);

      try {
        const response = await fetch(
          `${this.baseUrl}/api/system/warmup?timeoutMs=${this.backendWaitTimeoutMs}`,
          {
            method: 'GET',
            mode: 'cors',
            cache: 'no-store',
            signal: controller.signal
          }
        );

        if (response.ok) {
          this.lastSuccessAt = Date.now();
          return true;
        }

        // 503 aquí puede significar "sigo preparando la demo"
        if (response.status === 503 && attempt < this.maxAttempts) {
          await this.sleep(1600 * attempt);
          continue;
        }
      } catch {
        // silencioso a propósito
      } finally {
        clearTimeout(timeoutId);
      }

      if (attempt < this.maxAttempts) {
        await this.sleep(1600 * attempt);
      }
    }

    return false;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}