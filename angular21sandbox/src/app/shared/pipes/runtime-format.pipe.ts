import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(runtime: string | null | undefined): string {
    if (!runtime) return 'N/A';

    const minutes = Number(runtime.replace(' min', '').trim());
    if (Number.isNaN(minutes)) return runtime;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  }
}
