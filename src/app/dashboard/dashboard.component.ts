import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../api/auth/auth.service';

interface Subject {
  id: string;
  name: string;
  grade: string;
  students: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  activeTab = signal<'school-apps' | 'my-subjects' | 'timetable'>('my-subjects');
  selectedGrade = signal<string | null>('1');
  searchQuery = signal('');
  darkTheme = signal(false);
  showProfileDropdown = signal(false);

  subjects = signal<Subject[]>([
    {
      id: '1',
      name: 'English',
      grade: 'Grade 1 West',
      students: 24
    },
    {
      id: '2',
      name: 'Kiswahili',
      grade: 'Grade 2 West',
      students: 24
    },
    {
      id: '3',
      name: 'English',
      grade: 'Grade 3 West',
      students: 24
    },
    {
      id: '4',
      name: 'Science',
      grade: 'Grade 4 West',
      students: 24
    },
    {
      id: '5',
      name: 'English',
      grade: 'Grade 1 East',
      students: 24
    },
    {
      id: '6',
      name: 'Kiswahili',
      grade: 'Grade 2 East',
      students: 24
    },
    {
      id: '7',
      name: 'Kiswahili',
      grade: 'Grade 3 East',
      students: 24
    },
    {
      id: '8',
      name: 'Science',
      grade: 'Grade 4 East',
      students: 24
    }
  ]);

  grades = ['All', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4'];

  constructor(
    private router: Router,
    public authService: AuthService
  ) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  openSubject(subject: Subject) {
    this.router.navigate(['/subject-dashboard'], { state: subject });
  }

  setGrade(grade: string | null) {
    this.selectedGrade.set(grade);
  }

  getOrganizationInitials(): string {
    const orgName = this.authService.getAuthData()?.organization_name || '';
    return orgName
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2);
  }

  toggleProfileDropdown() {
    this.showProfileDropdown.set(!this.showProfileDropdown());
  }

  toggleDarkTheme() {
    this.darkTheme.set(!this.darkTheme());
  }
}
