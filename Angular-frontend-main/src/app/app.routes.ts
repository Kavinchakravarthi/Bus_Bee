import { Routes } from '@angular/router';
import { HomeSectionComponent } from './components/home-section/home-section.component';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { BusResultsComponent } from './components/bus-results/bus-results.component';
import { SeatSelectionComponent } from './components/seat-selection/seat-selection.component';
import { ScrollShowcaseComponent } from './components/product-showcase/product-showcase.component';
import { LoginComponent } from './Auth/login/login.component';
import { SignupComponent } from './Auth/signup/signup.component';
import { CancelTicketComponent } from './components/cancel-ticket/cancel-ticket.component';
import { RateJourneyComponent } from './components/rate-journey/rate-journey.component';
import { PaymentSectionComponent } from './components/payment-section/payment-section.component';

import { OffersPageComponent } from './components/offers-page/offers-page.component';
import { AboutComponent } from './components/about/about.component';
import { BookingsComponent } from './components/bookings/bookings.component';
import { DashboardComponent } from './admin/pages/dashboard/dashboard.component';
import { UserManagementComponent } from './admin/pages/user-management/user-management.component';
import { BusManagementComponent } from './admin/pages/bus-management/bus-management.component';
import { ContentManagementComponent } from './admin/pages/content-management/content-management.component';
import { ReportsComponent } from './admin/pages/reports/reports.component';
import { AdminpageComponent } from './admin/components/adminpage/adminpage.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';



export const routes: Routes = [
  { path: '', component: HomeSectionComponent },
  { path: 'about', component: AboutSectionComponent },
  { path: 'results', component: BusResultsComponent },
  { path: 'seats', component: SeatSelectionComponent },
  { path: 'product-showcase', component: ScrollShowcaseComponent },
  {path:'login', component:LoginComponent},
  {path:'signup',component:SignupComponent},
   {path:'cancel-ticket', component:CancelTicketComponent},
  {path:'offers',component:OffersPageComponent},
  {path:'aboutus',component:AboutComponent},
  {path:'bookings',component:BookingsComponent},
  {path:'rate-journey',component:RateJourneyComponent},
  {path:'payment',component:PaymentSectionComponent},
  {path:'forgot-password', component: ForgotPasswordComponent},
  {path:'reset-password/:token', component: ResetPasswordComponent},
  { 
    path: 'admin',
    component: AdminpageComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'user-management', component: UserManagementComponent },
      { path: 'bus-management', component: BusManagementComponent },
      { path: 'content-management', component: ContentManagementComponent },
      { path: 'reports', component: ReportsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' } // Default route
    ]
  },

];
