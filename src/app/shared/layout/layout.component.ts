import { Component, signal, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../../api/auth/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  @Input() pageTitle: string = 'Dashboard';
  @Input() breadcrumbs: { label: string; path?: string }[] = [{ label: 'Home' }, { label: 'Dashboard' }];
  @Input() darkTheme = signal(false);
  @Input() activeMenu = signal('teaching');
  @Output() menuChange = new EventEmitter<string>();
  @Output() darkThemeChange = new EventEmitter<boolean>();

  showProfileDropdown = signal(false);
  activeRoute = signal('dashboard');

  constructor(
    private router: Router,
    public authService: AuthService
  ) {
    // Load dark theme preference from localStorage
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme === 'dark') {
      this.darkTheme.set(true);
      this.applyDarkTheme();
    } else if (savedTheme === 'light') {
      this.darkTheme.set(false);
      this.applyLightTheme();
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.darkTheme.set(prefersDark);
      if (prefersDark) {
        this.applyDarkTheme();
      }
    }

    // Track active route for menu highlighting
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects;
        if (url.includes('dashboard') || url.includes('subject-dashboard')) {
          this.activeRoute.set('dashboard');
        } else if (url.includes('workplan')) {
          this.activeRoute.set('workplan');
        } else if (url.includes('diary')) {
          this.activeRoute.set('diary');
        } else if (url.includes('attendance')) {
          this.activeRoute.set('attendance');
        } else if (url.includes('grading')) {
          this.activeRoute.set('grading');
        } else if (url.includes('reports')) {
          this.activeRoute.set('reports');
        }
      });
  }

  private applyDarkTheme() {
    document.documentElement.classList.add('dark');
  }

  private applyLightTheme() {
    document.documentElement.classList.remove('dark');
  }

  toggleProfileDropdown() {
    this.showProfileDropdown.set(!this.showProfileDropdown());
  }

  toggleDarkTheme() {
    const newState = !this.darkTheme();
    this.darkTheme.set(newState);
    
    // Save preference to localStorage
    if (newState) {
      localStorage.setItem('theme-preference', 'dark');
      this.applyDarkTheme();
    } else {
      localStorage.setItem('theme-preference', 'light');
      this.applyLightTheme();
    }
    
    this.darkThemeChange.emit(newState);
  }

  onMenuChange(menu: string) {
    this.activeMenu.set(menu);
    this.menuChange.emit(menu);
  }

  navigateToBreadcrumb(path?: string) {
    if (path) {
      this.router.navigate([path]);
    }
  }

  getOrganizationInitials(): string {
    const orgName = this.authService.getAuthData()?.organization_name || '';
    return orgName
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToDashboard() {
    this.activeMenu.set('teaching');
    this.router.navigate(['/dashboard']);
  }

  goToSubjectDashboard() {
    this.activeMenu.set('teaching');
    this.router.navigate(['/subject-dashboard']);
  }

  goToWorkplan() {
    this.activeMenu.set('teaching');
    this.router.navigate(['/workplan']);
  }

  goToDiary() {
    this.activeMenu.set('teaching');
    this.router.navigate(['/diary']);
  }

  goToAttendance() {
    this.activeMenu.set('class-management');
    this.router.navigate(['/attendance']);
  }

  goToGrading() {
    this.activeMenu.set('class-management');
    this.router.navigate(['/grading']);
  }

  goToReports() {
    this.activeMenu.set('class-management');
    this.router.navigate(['/reports']);
  }

  isTeachingExpanded(): boolean {
    return this.activeMenu() === 'teaching' || 
           ['dashboard', 'workplan', 'diary'].includes(this.activeRoute());
  }

  isClassManagementExpanded(): boolean {
    return this.activeMenu() === 'class-management' || 
           ['attendance', 'grading', 'reports'].includes(this.activeRoute());
  }

  isExtendedLearningExpanded(): boolean {
    return this.activeMenu() === 'extended-learning';
  }
}
