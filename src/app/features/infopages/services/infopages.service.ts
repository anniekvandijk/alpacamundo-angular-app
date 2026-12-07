import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { defer, Observable, of, throwError } from 'rxjs';
import { Infopage } from '../models/infopage.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { CONTENT } from 'src/generated/content-index';

@Injectable({
  providedIn: 'root'
})
export class InfopagesService {
  private errorService = inject(ErrorService);
  private readonly infopages: Infopage[] = Object.values(CONTENT.infopages);

  getInfopages(_componentId: string): Observable<Infopage[]> {
    return defer(() => of(structuredClone(this.infopages)));
  }

  getInfopage(id: string, componentId: string): Observable<Infopage> {
    return defer(() => {
      const infopage = Object.hasOwn(CONTENT.infopages, id) ? CONTENT.infopages[id] : undefined;
      return infopage ? of(structuredClone(infopage))
        : this.fail<Infopage>(componentId, 404, `Infopage '${id}' is niet gevonden.`);
    });
  }

  private fail<T>(componentId: string, status: number, message: string): Observable<T> {
    const error = new HttpErrorResponse({ status, error: message });
    this.errorService.handleError(componentId, error);
    return throwError(() => error);
  }
}
