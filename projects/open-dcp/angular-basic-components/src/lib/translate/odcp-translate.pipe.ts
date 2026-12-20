import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { merge, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';

/**
 * Standalone translation pipe for the DCP Angular packages that works with every supported
 * `@ngx-translate/core` version (14 to 18), i.e. in Angular 17 and Angular 22 apps.
 *
 * ngx-translate's `TranslatePipe` is only standalone from v16, and `TranslateModule` was removed in v18,
 * so a package used by Angular 17 apps (ngx-translate 14) and Angular 22 apps (ngx-translate 18) cannot
 * import either of them. This pipe only uses `TranslateService` APIs that exist in all these versions.
 *
 * Usage: `{{ 'KEY' | odcpTranslate }}`, `{{ 'KEY' | odcpTranslate: { count: 2 } }}`
 */
@Pipe({
  name: 'odcpTranslate',
  standalone: true,
  pure: false,
})
export class OdcpTranslatePipe implements PipeTransform, OnDestroy {
  private readonly translate = inject(TranslateService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  private value = '';
  private lastKey: string | undefined;
  private lastParams: string | undefined;
  private subscription: Subscription | undefined;

  transform(key: string | null | undefined, params?: object): string {
    if (!key) {
      this.reset();
      return '';
    }

    const serializedParams = params ? JSON.stringify(params) : undefined;
    if (key === this.lastKey && serializedParams === this.lastParams) {
      return this.value;
    }

    this.reset();
    this.lastKey = key;
    this.lastParams = serializedParams;
    // `stream` emits now (or when the translations are loaded) and on every language change;
    // `onTranslationChange` covers translations added later with `setTranslation`.
    this.subscription = merge(
      this.translate.stream(key, params),
      this.translate.onTranslationChange.pipe(switchMap(() => this.translate.get(key, params))),
    ).subscribe((translated: string) => {
      this.value = translated;
      this.changeDetector.markForCheck();
    });

    return this.value;
  }

  ngOnDestroy(): void {
    this.reset();
  }

  private reset(): void {
    this.subscription?.unsubscribe();
    this.subscription = undefined;
    this.lastKey = undefined;
    this.lastParams = undefined;
    this.value = '';
  }
}
