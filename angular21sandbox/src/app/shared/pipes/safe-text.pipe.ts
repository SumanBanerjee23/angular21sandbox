import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'safeText',
  standalone: true
})
export class SafeTextPipe implements PipeTransform {
  transform(value: string | null | undefined, fallback = 'N/A'): string {
    const normalized = value?.trim();
    return normalized ? normalized : fallback;
  }
}
