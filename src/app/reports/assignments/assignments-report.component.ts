import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface Assignment {
  id: number;
  title: string;
  type: 'Formative' | 'Summative';
  dueDate: string;
  submitted: string; // e.g., "12/13"
  pending: number;
  graded: string; // e.g., "10/1"
  avgScore: string; // e.g., "86%"
}

interface MetricCard {
  label: string;
  value: string | number;
  description: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-assignments-report',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './assignments-report.component.html',
  styleUrls: ['./assignments-report.component.css']
})
export class AssignmentsReportComponent implements OnInit {
  selectedYear = signal<string>('2025');
  selectedTerm = signal<string>('Term 3');
  searchQuery = signal<string>('');

  metrics = signal<MetricCard[]>([
    {
      label: '73',
      value: 73,
      description: 'Total Assignments',
      icon: 'bookmark',
      color: '#36a8b7'
    },
    {
      label: '82%',
      value: '82%',
      description: 'Submission Rate',
      icon: 'chart',
      color: '#36a8b7'
    },
    {
      label: '2',
      value: 2,
      description: 'Pending Grading',
      icon: 'flag',
      color: '#36a8b7'
    },
    {
      label: '85%',
      value: '85%',
      description: 'Average Score',
      icon: 'users',
      color: '#36a8b7'
    }
  ]);

  assignmentData = signal<Assignment[]>([
    {
      id: 1,
      title: 'Reading Comprehension - Story Elements',
      type: 'Formative',
      dueDate: '2025-11-08',
      submitted: '12/13',
      pending: 1,
      graded: '10/1',
      avgScore: '86%'
    },
    {
      id: 2,
      title: 'Letter Formation Practice (A-M)',
      type: 'Formative',
      dueDate: '2025-11-06',
      submitted: '13/13',
      pending: 0,
      graded: '13/1',
      avgScore: '82%'
    },
    {
      id: 3,
      title: 'Listening Activity - Following Instructions',
      type: 'Formative',
      dueDate: '2025-11-10',
      submitted: '11/13',
      pending: 2,
      graded: '9/13',
      avgScore: '88%'
    },
    {
      id: 4,
      title: 'Picture Description Exercise',
      type: 'Formative',
      dueDate: '2025-11-12',
      submitted: '10/13',
      pending: 3,
      graded: '7/1',
      avgScore: '84%'
    },
    {
      id: 5,
      title: 'Period 2 Mid Term Exam - English',
      type: 'Summative',
      dueDate: '2025-10-28',
      submitted: '13/13',
      pending: 0,
      graded: '13/1',
      avgScore: '85%'
    },
    {
      id: 6,
      title: 'Phonics Assessment - Vowel Sounds',
      type: 'Formative',
      dueDate: '2025-11-04',
      submitted: '13/13',
      pending: 0,
      graded: '13/1',
      avgScore: '90%'
    },
    {
      id: 7,
      title: 'Creative Writing - My Family',
      type: 'Formative',
      dueDate: '2025-11-15',
      submitted: '8/13',
      pending: 5,
      graded: '5/13',
      avgScore: '79%'
    },
    {
      id: 8,
      title: 'Print Awareness Activity',
      type: 'Formative',
      dueDate: '2025-11-18',
      submitted: '3/13',
      pending: 10,
      graded: '0/13',
      avgScore: ''
    }
  ]);

  filteredAssignments = signal<Assignment[]>([]);

  ngOnInit() {
    this.filterAssignments();
  }

  filterAssignments() {
    const query = this.searchQuery().toLowerCase();
    const data = this.assignmentData();
    this.filteredAssignments.set(
      data.filter(assignment =>
        assignment.title.toLowerCase().includes(query) ||
        assignment.type.toLowerCase().includes(query)
      )
    );
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
    this.filterAssignments();
  }

  onYearChange(year: string) {
    this.selectedYear.set(year);
    // TODO: Fetch data for selected year
  }

  onTermChange(term: string) {
    this.selectedTerm.set(term);
    // TODO: Fetch data for selected term
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
  }

  exportReport() {
    console.log('Exporting assignments report...');
    // TODO: Implement export functionality
  }
}
