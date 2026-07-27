
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { LoadSpinnerService } from '../../services/load-spinner.service';

export const LoadSpinner: HttpInterceptorFn = (req, next) => {

  const loadingService = inject(LoadSpinnerService);

  loadingService.show();

  return next(req).pipe(
    finalize(() => loadingService.hide())
  );

};