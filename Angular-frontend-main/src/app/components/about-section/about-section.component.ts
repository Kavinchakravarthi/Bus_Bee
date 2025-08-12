import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../admin/services/content.service';
import { WebsiteContent } from '../../admin/models/content.model';
 
@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-section.component.html',
  styleUrls: ['./about-section.component.css']
})
export class AboutSectionComponent implements OnInit {
  features: WebsiteContent['services']['features'] = [];
   welcomeText: string = '';

  constructor(private contentService: ContentService) {}

  ngOnInit(): void {
    this.contentService.getContent().subscribe((data) => {
      this.features = data.services?.features || [];
       this.welcomeText = data.home.welcomeText;
    });
  }
}
