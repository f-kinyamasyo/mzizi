import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LayoutComponent } from '../shared/layout/layout.component';
import { AddAssignmentComponent } from '../subject-dashboard/add-assignment/add-assignment.component';

interface StatisticCard {
  value: string | number;
  label: string;
  icon: string;
}

interface DiaryAssignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'Ongoing' | 'Overdue' | 'Due Soon';
  submissions: number;
  totalSubmissions: number;
  completionRate: number;
}

@Component({
  selector: 'app-diary',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent, AddAssignmentComponent],
  templateUrl: './diary.component.html',
  styleUrls: ['./diary.component.css']
})
export class DiaryComponent {
  activeMenu = signal('diary');
  darkTheme = signal(false);
  searchQuery = signal('');
  selectedYear = signal('2025');
  selectedPeriod = signal('Term 3');
  selectedWeek = signal('Week 1');
  showAddAssignment = signal(false);

  years = ['2023', '2024', '2025', '2026', '2027'];
  periods = ['Term 1', 'Term 2', 'Term 3'];
  weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8', 'Week 9', 'Week 10'];

  statisticsCards = signal<StatisticCard[]>([
    {
      value: '73',
      label: 'Total Active Assignments',
      icon: 'book-bookmark'
    },
    {
      value: '82%',
      label: 'Submission Rate',
      icon: 'checks'
    },
    {
      value: '2',
      label: 'Pending Grading',
      icon: 'pen-nib'
    }
  ]);

  diaryAssignments = signal<DiaryAssignment[]>([
    {
      id: '1',
      title: 'Phonics Practice: Letter Sounds',
      description: 'Read the story and answer questions about the main characters and plot.',
      dueDate: '5/10/2025',
      status: 'Ongoing',
      submissions: 35,
      totalSubmissions: 38,
      completionRate: 92
    },
    {
      id: '2',
      title: 'Grammar Exercise: Nouns and Verbs',
      description: 'Complete the fill-in-the-blank exercises using proper verb conjugation.',
      dueDate: '6/10/2025',
      status: 'Ongoing',
      submissions: 36,
      totalSubmissions: 38,
      completionRate: 95
    },
    {
      id: '3',
      title: 'Creative Writing: Story Development',
      description: 'Write a short story following the given plot outline and character descriptions.',
      dueDate: '7/10/2025',
      status: 'Ongoing',
      submissions: 32,
      totalSubmissions: 38,
      completionRate: 84
    },
    {
      id: '4',
      title: 'Reading Comprehension: Folktales',
      description: 'Read selected folktales and answer comprehension questions.',
      dueDate: '8/10/2025',
      status: 'Ongoing',
      submissions: 38,
      totalSubmissions: 38,
      completionRate: 100
    },
    {
      id: '5',
      title: 'Vocabulary Building: Academic Words',
      description: 'Learn and use 20 new academic vocabulary words in context.',
      dueDate: '4/10/2025',
      status: 'Overdue',
      submissions: 30,
      totalSubmissions: 38,
      completionRate: 79
    },
    {
      id: '6',
      title: 'Speaking Practice: Pronunciation',
      description: 'Record yourself reading the provided text with correct pronunciation.',
      dueDate: '9/10/2025',
      status: 'Due Soon',
      submissions: 15,
      totalSubmissions: 38,
      completionRate: 39
    },
    {
      id: '7',
      title: 'Essay Writing: Persuasive Piece',
      description: 'Write a persuasive essay on a topic of your choice with proper structure.',
      dueDate: '10/10/2025',
      status: 'Ongoing',
      submissions: 28,
      totalSubmissions: 38,
      completionRate: 74
    },
    {
      id: '8',
      title: 'Listening Exercise: Audio Comprehension',
      description: 'Listen to the audio clips and answer the comprehension questions.',
      dueDate: '11/10/2025',
      status: 'Ongoing',
      submissions: 34,
      totalSubmissions: 38,
      completionRate: 89
    }
  ]);

  constructor(private router: Router) {}

  getProgressSegments(completionRate: number): boolean[] {
    const segments = new Array(10).fill(false);
    const filledSegments = Math.round((completionRate / 100) * 10);
    for (let i = 0; i < filledSegments; i++) {
      segments[i] = true;
    }
    return segments;
  }

  getStatusBadgeColor(status: string): string {
    switch (status) {
      case 'Ongoing':
        return '#36a8b7';
      case 'Overdue':
        return '#d32f2f';
      case 'Due Soon':
        return '#f57c00';
      default:
        return '#36a8b7';
    }
  }

  getStatusBadgeBackground(status: string): string {
    switch (status) {
      case 'Ongoing':
        return '#ebffee';
      case 'Overdue':
        return '#ffebee';
      case 'Due Soon':
        return '#fff3e0';
      default:
        return '#ebffee';
    }
  }

  openAssignment(assignmentId: string): void {
    console.log('Opening assignment:', assignmentId);
    this.router.navigate(['/assignment', assignmentId]);
  }

  createNewAssignment(): void {
    this.showAddAssignment.set(true);
  }

  onCancelAddAssignment(): void {
    this.showAddAssignment.set(false);
  }

  onSaveAssignment(assignment: any): void {
    console.log('New assignment saved:', assignment);
    // Add to assignments list
    this.diaryAssignments.set([...this.diaryAssignments(), {
      id: Date.now().toString(),
      title: assignment.title,
      description: assignment.description,
      dueDate: assignment.dueDate,
      status: 'Ongoing',
      submissions: 0,
      totalSubmissions: 38,
      completionRate: 0
    }]);
    this.showAddAssignment.set(false);
  }

  filterAssignments(): void {
    console.log('Filtering assignments');
  }

  moreOptions(assignmentId: string): void {
    console.log('More options for assignment:', assignmentId);
  }
}
