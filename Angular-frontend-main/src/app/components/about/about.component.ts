import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../admin/services/content.service';
import { WebsiteContent } from '../../admin/models/content.model';
 

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {


  founders: WebsiteContent['about']['founders'] = [];
  milestones: WebsiteContent['about']['milestones'] = [];
  stats: WebsiteContent['about']['stats'] = [];

  constructor(private contentService: ContentService) {}

  ngOnInit(): void {
    this.contentService.getContent().subscribe((data) => {
      if (data.about) {
        this.founders = data.about.founders;
        this.milestones = data.about.milestones;
        this.stats = data.about.stats;
      }
    });
  }


  
  goHome() {
    window.location.href = '/';
  }
}