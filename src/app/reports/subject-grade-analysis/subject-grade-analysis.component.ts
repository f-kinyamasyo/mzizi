import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface StudentAnalysis {
  id: number;
  name: string;
  studentId: string;
  avatar: string;
  score: number;
  grade: 'EE' | 'ME' | 'AE' | 'BE';
  progress?: number; // percentage change
  improvementTrend?: 'up' | 'down' | 'flat';
}

interface PerformanceStatistic {
  grade: 'EE' | 'ME' | 'AE' | 'BE';
  label: string;
  count: number;
  color: string;
}

@Component({
  selector: 'app-subject-grade-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './subject-grade-analysis.component.html',
  styleUrls: ['./subject-grade-analysis.component.css']
})
export class SubjectGradeAnalysisComponent implements OnInit {
  selectedYear = signal<string>('2025');
  selectedTerm = signal<string>('Term 3');
  searchQuery = signal<string>('');

  performanceStats = signal<PerformanceStatistic[]>([
    { grade: 'EE', label: 'Exceeds Expectations', count: 7, color: '#26c485' },
    { grade: 'ME', label: 'Meets Expectations', count: 6, color: '#36a8b7' },
    { grade: 'AE', label: 'Approaches Expectations', count: 0, color: '#f5b938' },
    { grade: 'BE', label: 'Below Expectations', count: 0, color: '#ff4545' }
  ]);

  topStudents = signal<StudentAnalysis[]>([
    { id: 1, name: 'Baraka Simeone', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'EE' },
    { id: 2, name: 'Baraka Simeone', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'EE' },
    { id: 3, name: 'Baraka Simeone', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'EE' },
    { id: 4, name: 'Baraka Simeone', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'EE' },
    { id: 5, name: 'Baraka Simeone', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'EE' }
  ]);

  mostImproved = signal<StudentAnalysis[]>([
    { id: 1, name: 'Brian Kamau', studentId: 'ADM/2025/001', avatar: '👨‍🦲', score: 94.3, grade: 'ME', progress: 9, improvementTrend: 'up' },
    { id: 2, name: 'Irene Chebet', studentId: 'ADM/2025/001', avatar: '👩‍🦰', score: 94.3, grade: 'ME', progress: 9, improvementTrend: 'up' },
    { id: 3, name: 'David Mwangi', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'ME', progress: 9, improvementTrend: 'up' },
    { id: 4, name: 'Esther Njeri', studentId: 'ADM/2025/001', avatar: '👩‍🦱', score: 94.3, grade: 'ME', progress: 9, improvementTrend: 'up' },
    { id: 5, name: 'Jane Nyambura', studentId: 'ADM/2025/001', avatar: '👩‍🦱', score: 94.3, grade: 'ME', progress: 9, improvementTrend: 'up' }
  ]);

  bottomStudents = signal<StudentAnalysis[]>([
    { id: 1, name: 'Akinyi Otieno', studentId: 'ADM/2025/001', avatar: '👩‍🦱', score: 94.3, grade: 'BE' },
    { id: 2, name: 'Mary Wangari', studentId: 'ADM/2025/001', avatar: '👩‍🦱', score: 94.3, grade: 'BE' },
    { id: 3, name: 'Esther Njeri', studentId: 'ADM/2025/001', avatar: '👩‍🦰', score: 94.3, grade: 'BE' },
    { id: 4, name: 'James Kipchoge', studentId: 'ADM/2025/001', avatar: '👨‍🦲', score: 94.3, grade: 'BE' },
    { id: 5, name: 'Francis Omondi', studentId: 'ADM/2025/001', avatar: '👨‍🦱', score: 94.3, grade: 'BE' }
  ]);

  ngOnInit() {
    // Component initialization
  }

  getGradeColor(grade: 'EE' | 'ME' | 'AE' | 'BE'): string {
    const colors: Record<string, string> = {
      'EE': '#26c485',
      'ME': '#36a8b7',
      'AE': '#f5b938',
      'BE': '#ff4545'
    };
    return colors[grade] || '#999';
  }

  getSectionBgClass(type: 'top' | 'improved' | 'bottom'): string {
    const classes: Record<string, string> = {
      'top': 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
      'improved': 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
      'bottom': 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
    };
    return classes[type] || '';
  }

  getHeaderBgClass(type: 'top' | 'improved' | 'bottom'): string {
    const classes: Record<string, string> = {
      'top': 'bg-green-100 dark:bg-green-900/40',
      'improved': 'bg-blue-100 dark:bg-blue-900/40',
      'bottom': 'bg-red-100 dark:bg-red-900/40'
    };
    return classes[type] || '';
  }

  getHeaderIconColor(type: 'top' | 'improved' | 'bottom'): string {
    const colors: Record<string, string> = {
      'top': '#10b981',
      'improved': '#3b82f6',
      'bottom': '#ef4444'
    };
    return colors[type] || '#999';
  }

  onYearChange(year: string) {
    this.selectedYear.set(year);
    // TODO: Fetch data for selected year
  }

  onTermChange(term: string) {
    this.selectedTerm.set(term);
    // TODO: Fetch data for selected term
  }

  viewStudent(studentId: number) {
    console.log('View student:', studentId);
    // TODO: Navigate to student detail view
  }
}
