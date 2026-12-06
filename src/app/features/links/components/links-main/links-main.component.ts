import { Component, OnInit, inject } from '@angular/core';
import { Link } from 'src/app/features/links/models/link.model';
import { LinkService } from 'src/app/features/links/services/link.service';
import { Observable, map } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { HttploaderComponent } from 'src/app/shared/components/pageloader/httploader.component';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    HttploaderComponent
  ],
  selector: 'app-links-main',
  templateUrl: './links-main.component.html',
  styleUrls: ['./links-main.component.scss']
})
export class LinksMainComponent implements OnInit {
  readonly componentId = this.constructor.name;
  private linkService = inject(LinkService);
  private readonly collator = new Intl.Collator('nl', { sensitivity: 'base' });
  groupedLinks$!: Observable<{ [key: string]: Link[] }>;
  
  ngOnInit(): void {
    this.groupedLinks$ = this.linkService.getLinks().pipe(
      map((links) => this.groupLinksByType(links))
    );
  }

  private groupLinksByType(links: Link[]): { [key: string]: Link[] } {
    return [...links]
      .sort((left, right) => this.collator.compare(left.title, right.title)
        || (left.id < right.id ? -1 : left.id > right.id ? 1 : 0))
      .reduce<{ [key: string]: Link[] }>((acc, link) => {
        if (!acc[link.linkType]) {
          acc[link.linkType] = [];
        }
        acc[link.linkType].push(link);
        return acc;
      }, {});
  }

  navigateTo(link: Link): void {
    window.open(link.url, '_blank');
  }
}
