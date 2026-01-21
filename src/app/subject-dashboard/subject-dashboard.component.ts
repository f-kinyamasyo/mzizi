import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../api/auth/auth.service';
import { LayoutComponent } from '../shared/layout/layout.component';
import { AddAssignmentComponent } from './add-assignment/add-assignment.component';

interface StudentRanking {
  rank: number;
  name: string;
  points: number;
  badge: string;
}

interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'grading' | 'ongoing';
  submissions: number;
  totalSubmissions: number;
}

@Component({
  selector: 'app-subject-dashboard',
  standalone: true,
  imports: [CommonModule, LayoutComponent, AddAssignmentComponent],
  templateUrl: './subject-dashboard.component.html',
  styleUrl: './subject-dashboard.component.css'
})
export class SubjectDashboardComponent implements OnInit {
  activeMenu = signal('teaching');
  darkTheme = signal(false);
  subjectName = signal('English');
  subjectClass = signal('Grade 1 West');
  schemeCoverage = signal(40);
  todayAttendance = signal('92% (35/38)');
  pendingGrading = signal(2);
  hasRedSchedule = signal(true);
  showAddAssignment = signal(false);

  studentRankings = signal<StudentRanking[]>([
    { rank: 1, name: 'Jane Doe', points: 10500, badge: 'Genius Guru' },
    { rank: 2, name: 'Ann Waiwimu', points: 7860, badge: 'Academic Champion' },
    { rank: 3, name: 'Julius Mutie', points: 7720, badge: 'Academic Champion' },
    { rank: 4, name: 'Kaka Duma', points: 5500, badge: 'Safari Star' },
    { rank: 5, name: 'Andrew Mwiti', points: 5234, badge: 'Safari Star' },
    { rank: 6, name: 'Baraka Simeone', points: 3570, badge: 'Mzizi Mentor' },
    { rank: 7, name: 'John Doe', points: 1250, badge: 'Skuza Learner' }
  ]);

  assignments = signal<Assignment[]>([
    {
      id: '1',
      title: 'Phonics Practice: Letter Sounds',
      description: 'Read the story and answer questions about the main characters and plot.',
      dueDate: '5/10/2025',
      status: 'pending',
      submissions: 35,
      totalSubmissions: 38
    },
    {
      id: '2',
      title: 'Phonics Practice: Letter Sounds',
      description: 'Read the story and answer questions about the main characters and plot.',
      dueDate: '5/10/2025',
      status: 'ongoing',
      submissions: 35,
      totalSubmissions: 38
    },
    {
      id: '3',
      title: 'Phonics Practice: Letter Sounds',
      description: 'Read the story and answer questions about the main characters and plot.',
      dueDate: '5/10/2025',
      status: 'ongoing',
      submissions: 35,
      totalSubmissions: 38
    },
    {
      id: '4',
      title: 'Phonics Practice: Letter Sounds',
      description: 'Read the story and answer questions about the main characters and plot.',
      dueDate: '5/10/2025',
      status: 'ongoing',
      submissions: 35,
      totalSubmissions: 38
    }
  ]);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public authService: AuthService
  ) {}

  ngOnInit() {
    // Get subject data from route params or navigation state
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      const subject = navigation.extras.state as { name?: string; grade?: string };
      if (subject.name) this.subjectName.set(subject.name);
      if (subject.grade) this.subjectClass.set(subject.grade);
    }
  }

  addAssignment() {
    this.showAddAssignment.set(true);
  }

  onCancelAddAssignment() {
    this.showAddAssignment.set(false);
  }

  onSaveAssignment(assignment: any) {
    console.log('New assignment saved:', assignment);
    // Add to assignments list
    this.assignments.set([...this.assignments(), {
      id: Date.now().toString(),
      title: assignment.title,
      description: assignment.description,
      dueDate: assignment.dueDate,
      status: 'pending',
      submissions: 0,
      totalSubmissions: 38
    }]);
    this.showAddAssignment.set(false);
  }

  openAssignment(assignment: Assignment) {
    console.log('Open Assignment:', assignment);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending':
        return 'text-red-500';
      case 'grading':
        return 'text-orange-500';
      case 'ongoing':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'pending':
        return 'Pending Grading';
      case 'grading':
        return 'Grading';
      case 'ongoing':
        return 'Ongoing';
      default:
        return status;
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      case 'grading':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300';
      case 'ongoing':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  }
}
