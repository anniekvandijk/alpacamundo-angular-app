import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, defer, of, throwError } from 'rxjs';
import { Link } from '../models/link.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { CONTENT } from 'src/generated/content-index';

@Injectable({
  providedIn: 'root'
})
export class LinkService {
  private errorService = inject(ErrorService);
  private readonly links: Link[] = Object.values(CONTENT.links);
  private readonly linkTypes: string[] = [...new Set(this.links.map(link => link.linkType))];

  getLinks(): Observable<Link[]> {
    return defer(() => of(structuredClone(this.links)));
  }

  getLink(id: string, componentId: string): Observable<Link> {
    return defer(() => {
      const link = Object.hasOwn(CONTENT.links, id) ? CONTENT.links[id] : undefined;
      return link ? of(structuredClone(link))
        : this.fail<Link>(componentId, 404, `Link '${id}' is niet gevonden.`);
    });
  }

  // LinkTypes

  getLinkTypes(): Observable<string[]> {
    return defer(() => of([...this.linkTypes]));
  }

  getLinkType(id: string, componentId: string): Observable<string> {
    return defer(() => {
      const linkType = this.linkTypes.find(linkType => linkType === id);
      return linkType !== undefined ? of(linkType)
        : this.fail<string>(componentId, 404, `Linkcategorie '${id}' is niet gevonden.`);
    });
  }

  private fail<T>(componentId: string, status: number, message: string): Observable<T> {
    const error = new HttpErrorResponse({ status, error: message });
    this.errorService.handleError(componentId, error);
    return throwError(() => error);
  }
}