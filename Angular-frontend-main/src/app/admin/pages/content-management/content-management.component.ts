import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebsiteContent } from '../../models/content.model';
import { ContentService } from '../../services/content.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-content-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './content-management.component.html',
  styleUrls: ['./content-management.component.css']
})
export class ContentManagementComponent implements OnInit {
  // Use inject() instead of constructor injection to avoid potential circular dependencies
  private contentService = inject(ContentService);

  @ViewChild('banner1Upload') banner1Upload!: ElementRef<HTMLInputElement>;
  @ViewChild('banner2Upload') banner2Upload!: ElementRef<HTMLInputElement>;
  @ViewChild('banner3Upload') banner3Upload!: ElementRef<HTMLInputElement>;
  @ViewChild('founder1ImageUpload') founder1ImageUpload!: ElementRef<HTMLInputElement>;
  @ViewChild('founder2ImageUpload') founder2ImageUpload!: ElementRef<HTMLInputElement>;

  activeTab: 'home' | 'about' | 'services' = 'home';
  contentData: WebsiteContent;
  isLoading = false;
  saveInProgress = false;
  

  // In your component class
imageBaseUrl = 'http://localhost:3000'; // Adjust this to your backend URL

getImageUrl(path: string): string {
  if (!path) return '';
  
  // If it's already a full URL, return as-is
  if (path.startsWith('http')) return path;
  
  // If it starts with /uploads, prepend base URL
  if (path.startsWith('/uploads')) return `${this.imageBaseUrl}${path}`;
  
  // For asset paths, return as-is (assuming they're in assets folder)
  return path;
}

  selectedFiles: { [key: string]: File | null } = {
    'banner-1': null,
    'banner-2': null,
    'banner-3': null,
    'founder-1-image': null,
    'founder-2-image': null
  };

  constructor() {
    this.contentData = this.getDefaultContent();
  }


  ngOnInit(): void {
    this.loadContent();
  }

  private getDefaultContent(): WebsiteContent {
    return {
      home: {
        banner1: '/assets/Images/bus26.png',
        banner2: '/assets/Images/bus27.jpg',
        banner3: '/assets/Images/bus30.png',
        welcomeText: 'Welcome to our bus booking platform'
      },
      about: {
        image: '/assets/about-default.jpg',
        text1: 'About us text part 1',
        text2: 'About us text part 2',
        founders: [
          {  
            name: 'Phanindra Sama',
            role: 'Co-Founder & Former CEO',
            image: '/assets/Images/bus33.jpg',
            bio: 'Visionary entrepreneur who pioneered online bus ticketing in India.',
            social: { linkedin: '#', twitter: '#' }
          },
          {
            name: 'Sudhakar Pasupunuri',
            role: 'Co-Founder & CTO',
            image: '/assets/Images/bus35.jpg',
            bio: 'Technology architect behind the platform.',
            social: { linkedin: '#', twitter: '#' }
          }
        ],
        milestones: [
          { year: '2006', event: 'Founded in Bangalore' },
          { year: '2013', event: 'Acquired by ibibo Group' },
          { year: '2023', event: 'Serving 100,000+ routes' }
        ],
        stats: [
          { value: '20M+', label: 'Tickets annually', icon: 'ticket' },
          { value: '2,500+', label: 'Bus operators', icon: 'bus' },
          { value: '100K+', label: 'Routes covered', icon: 'map' },
          { value: '10M+', label: 'Happy customers', icon: 'user-group' }
        ]
      },
      services: {
        service1: '/assets/Images/bus30.jpg',
        service2: '/assets/Images/bus30.jpg',
        service3: '/assets/Images/bus30.jpg',
        features: [
          {
            title: 'Easy Booking',
            description: 'Our platform makes booking your bus tickets as easy as 1-2-3.',
            icon: 'ticket'
          },
          {
            title: 'Best Prices',
            description: 'We partner with hundreds of bus operators to bring you the best prices.',
            icon: 'money'
          },
          {
            title: 'Safe Travel',
            description: 'Your safety is our priority.',
            icon: 'shield'
          }
        ]
      }
    };
  }

  private loadContent(): void {
    this.isLoading = true;
    this.contentService.getContent()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (content) => {
          this.contentData = content;
        },
        error: (err) => {
          console.error('Failed to load content:', err);
          alert('Failed to load content. Using default content instead.');
          this.contentData = this.getDefaultContent();
        }
      });
  }

  showTab(tab: 'home' | 'about' | 'services'): void {
    this.activeTab = tab;
  }

  onFileSelected(event: Event, type: string): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) {
      this.selectedFiles[type] = input.files[0];
      
      // Create a preview of the image
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        this.updateContentWithImage(type, result);
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

 private updateContentWithImage(type: string, imageUrl: string): void {
  switch (type) {
    case 'banner-1':
      this.contentData.home.banner1 = imageUrl;
      break;
    case 'banner-2':
      this.contentData.home.banner2 = imageUrl;
      break;
    case 'banner-3':
      this.contentData.home.banner3 = imageUrl;
      break;
    case 'founder-1-image':
      this.contentData.about.founders[0].image = imageUrl;
      break;
    case 'founder-2-image':
      this.contentData.about.founders[1].image = imageUrl;
      break;
  }
}

  // Home section methods
  uploadBanner(bannerNumber: 1 | 2 | 3): void {
  const type = `banner-${bannerNumber}`;
  if (!this.selectedFiles[type]) {
    alert('Please select an image to upload');
    return;
  }

  this.saveInProgress = true;
  this.contentService.uploadImage(this.selectedFiles[type]!)
    .subscribe({
      next: (response) => {
        // Update the local content data immediately for preview
        this.updateContentWithImage(type, response.imageUrl);
        
        // Save to server
        this.contentService.updateHomeContent(this.contentData.home)
          .subscribe({
            next: () => {
              alert(`Banner ${bannerNumber} uploaded successfully`);
              this.selectedFiles[type] = null;
              // Reset the file input
              if (bannerNumber === 2) {
                this.banner2Upload.nativeElement.value = '';
              }
            },
            error: (err) => {
              console.error('Failed to update banner:', err);
              alert('Failed to save banner. Please try again.');
              this.saveInProgress = false;
            }
          });
      },
      error: (err) => {
        console.error('Image upload failed:', err);
        alert('Failed to upload image. Please try again.');
        this.saveInProgress = false;
      }
    });
}


  updateWelcomeText(): void {
    if (!this.contentData.home.welcomeText.trim()) {
      alert('Please enter welcome text');
      return;
    }

    this.saveInProgress = true;
    this.contentService.updateHomeContent(this.contentData.home)
      .pipe(finalize(() => this.saveInProgress = false))
      .subscribe({
        next: () => {
          alert('Welcome text updated successfully');
        },
        error: (err) => {
          console.error('Failed to update welcome text:', err);
          alert('Failed to update welcome text. Please try again.');
        }
      });
  }

  // About section methods
  updateFounder(index: number): void {
    const founder = this.contentData.about.founders[index];
    if (!founder.name.trim() || !founder.bio.trim()) {
      alert('Please fill all required fields');
      return;
    }

    this.saveInProgress = true;
    this.contentService.updateAboutContent(this.contentData.about)
      .pipe(finalize(() => this.saveInProgress = false))
      .subscribe({
        next: () => {
          alert(`Founder ${index + 1} updated successfully`);
        },
        error: (err) => {
          console.error('Failed to update founder:', err);
          alert('Failed to update founder. Please try again.');
        }
      });
  }

  updateFounderImage(index: number): void {
  const type = `founder-${index + 1}-image`;
  const file = this.selectedFiles[type];
  
  if (!file) {
    alert('Please select an image to upload');
    return;
  }

  this.saveInProgress = true;
  this.contentService.uploadImage(file)
    .subscribe({
      next: (response) => {
        // Update the local content data immediately for preview
        this.contentData.about.founders[index].image = response.imageUrl;
        
        // Save to server
        this.contentService.updateAboutContent(this.contentData.about)
          .subscribe({
            next: () => {
              alert(`Founder ${index + 1} image updated successfully`);
              this.selectedFiles[type] = null;
              // Reset the file input
              if (index === 0) {
                this.founder1ImageUpload.nativeElement.value = '';
              } else if (index === 1) {
                this.founder2ImageUpload.nativeElement.value = '';
              }
            },
            error: (err) => {
              console.error('Failed to update founder:', err);
              alert('Failed to save founder image. Please try again.');
              this.saveInProgress = false;
            }
          });
      },
      error: (err) => {
        console.error('Image upload failed:', err);
        alert('Failed to upload image. Please try again.');
        this.saveInProgress = false;
      }
    });
}


  updateAboutText(): void {
    if (!this.contentData.about.text1.trim() || !this.contentData.about.text2.trim()) {
      alert('Please fill all about text fields');
      return;
    }

    this.saveInProgress = true;
    this.contentService.updateAboutContent(this.contentData.about)
      .pipe(finalize(() => this.saveInProgress = false))
      .subscribe({
        next: () => {
          alert('About text updated successfully');
        },
        error: (err) => {
          console.error('Failed to update about text:', err);
          alert('Failed to update about text. Please try again.');
        }
      });
  }

  updateMilestones(): void {
    this.saveInProgress = true;
    this.contentService.updateAboutContent(this.contentData.about)
      .pipe(finalize(() => this.saveInProgress = false))
      .subscribe({
        next: () => {
          alert('Milestones updated successfully');
        },
        error: (err) => {
          console.error('Failed to update milestones:', err);
          alert('Failed to update milestones. Please try again.');
        }
      });
  }

  updateStats(): void {
    this.saveInProgress = true;
    this.contentService.updateAboutContent(this.contentData.about)
      .pipe(finalize(() => this.saveInProgress = false))
      .subscribe({
        next: () => {
          alert('Statistics updated successfully');
        },
        error: (err) => {
          console.error('Failed to update statistics:', err);
          alert('Failed to update statistics. Please try again.');
        }
      });
  }

  addMilestone(): void {
    this.contentData.about.milestones.push({ year: '', event: '' });
  }

  removeMilestone(index: number): void {
    this.contentData.about.milestones.splice(index, 1);
    this.updateMilestones();
  }

  // Services section methods
  updateFeature(index: number): void {
    const feature = this.contentData.services.features[index];
    if (!feature.title.trim() || !feature.description.trim()) {
      alert('Please fill all required fields');
      return;
    }

    this.saveInProgress = true;
    this.contentService.updateServicesContent(this.contentData.services)
      .pipe(finalize(() => this.saveInProgress = false))
      .subscribe({
        next: () => {
          alert(`Feature ${index + 1} updated successfully`);
        },
        error: (err) => {
          console.error('Failed to update feature:', err);
          alert('Failed to update feature. Please try again.');
        }
      });
  }

  // File input triggers
  triggerBanner1Upload(): void {
    this.banner1Upload.nativeElement.click();
  }

  triggerBanner2Upload(): void {
    this.banner2Upload.nativeElement.click();
  }

  triggerBanner3Upload(): void {
    this.banner3Upload.nativeElement.click();
  }

  triggerFounder1ImageUpload(): void {
    this.founder1ImageUpload.nativeElement.click();
  }

  triggerFounder2ImageUpload(): void {
    this.founder2ImageUpload.nativeElement.click();
  }
}