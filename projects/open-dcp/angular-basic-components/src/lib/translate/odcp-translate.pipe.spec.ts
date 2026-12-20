import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { OdcpTranslatePipe } from './odcp-translate.pipe';

@Component({
  standalone: true,
  imports: [OdcpTranslatePipe],
  template: `<span>{{ key | odcpTranslate: params }}</span>`,
})
class HostComponent {
  key: string | null = 'HELLO';
  params: object | undefined;
}

describe('OdcpTranslatePipe', () => {
  let fixture: ComponentFixture<HostComponent>;
  let translate: TranslateService;

  const text = () => (fixture.nativeElement as HTMLElement).textContent?.trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot(), HostComponent],
    }).compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', { HELLO: 'Hello', COUNT: '{{count}} items' });
    translate.setTranslation('de', { HELLO: 'Hallo' });
    translate.use('en');

    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('translates a key', () => {
    expect(text()).toBe('Hello');
  });

  it('interpolates params', () => {
    fixture.componentInstance.key = 'COUNT';
    fixture.componentInstance.params = { count: 2 };
    fixture.detectChanges();
    expect(text()).toBe('2 items');
  });

  it('updates on language change', () => {
    translate.use('de');
    fixture.detectChanges();
    expect(text()).toBe('Hallo');
  });

  it('updates when translations are added later', () => {
    translate.setTranslation('en', { HELLO: 'Hi' }, true);
    fixture.detectChanges();
    expect(text()).toBe('Hi');
  });

  it('returns an empty string for an empty key', () => {
    fixture.componentInstance.key = null;
    fixture.detectChanges();
    expect(text()).toBe('');
  });
});
