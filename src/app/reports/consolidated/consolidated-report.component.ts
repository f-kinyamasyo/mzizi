import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface StudentPerformance {
  id: number;
  name: string;
  avatar: string;
  attendanceRate: number;
  submissionRate: number;
  grade: 'EE' | 'ME' | 'AE' | 'BE';
}

interface PerformanceStatistic {
  grade: 'EE' | 'ME' | 'AE' | 'BE';
  label: string;
  count: number;
  color: string;
}

@Component({
  selector: 'app-consolidated-report',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './consolidated-report.component.html',
  styleUrls: ['./consolidated-report.component.css']
})
export class ConsolidatedReportComponent implements OnInit {
  selectedYear = signal<string>('2025');
  selectedTerm = signal<string>('Term 3');
  searchQuery = signal<string>('');

  performanceStats = signal<PerformanceStatistic[]>([
    { grade: 'EE', label: 'Exceeds Expectations', count: 7, color: '#26c485' },
    { grade: 'ME', label: 'Meets Expectations', count: 6, color: '#36a8b7' },
    { grade: 'AE', label: 'Approaches Expectations', count: 0, color: '#f5b938' },
    { grade: 'BE', label: 'Below Expectations', count: 0, color: '#ff4545' }
  ]);

  studentPerformanceData = signal<StudentPerformance[]>([
    { id: 1, name: 'Peter Mwaniki', avatar: '👨‍🦰', attendanceRate: 98, submissionRate: 80, grade: 'ME' },
    { id: 2, name: 'Sarah Johnson', avatar: '👩‍🦰', attendanceRate: 95, submissionRate: 75, grade: 'AE' },
    { id: 3, name: 'Michael Chen', avatar: '👨‍🦲', attendanceRate: 90, submissionRate: 85, grade: 'EE' },
    { id: 4, name: 'Aisha Basira', avatar: '👩‍🦱', attendanceRate: 92, submissionRate: 88, grade: 'BE' },
    { id: 5, name: 'Raj Patel', avatar: '👨‍🦲', attendanceRate: 89, submissionRate: 82, grade: 'EE' },
    { id: 6, name: 'Linda Gomez', avatar: '👩‍🦲', attendanceRate: 94, submissionRate: 78, grade: 'BE' },
    { id: 7, name: 'Tommy Lee', avatar: '👨‍🦲', attendanceRate: 87, submissionRate: 80, grade: 'EE' },
    { id: 8, name: 'Nia Thompson', avatar: '👩‍🦱', attendanceRate: 93, submissionRate: 90, grade: 'EE' },
    { id: 9, name: 'Markus Schulz', avatar: '👨‍🦱', attendanceRate: 88, submissionRate: 76, grade: 'EE' },
    { id: 10, name: 'Elena Ivanova', avatar: '👩‍🦲', attendanceRate: 91, submissionRate: 84, grade: 'AE' }
  ]);

  filteredStudents = signal<StudentPerformance[]>([]);

  ngOnInit() {
    this.filterStudents();
  }

  filterStudents() {
    const query = this.searchQuery().toLowerCase();
    const data = this.studentPerformanceData();
    this.filteredStudents.set(
      data.filter(student => 
        student.name.toLowerCase().includes(query)
      )
    );
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
    this.filterStudents();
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

  getGradeBgClass(grade: 'EE' | 'ME' | 'AE' | 'BE'): string {
    const classes: Record<string, string> = {
      'EE': 'bg-green-100',
      'ME': 'bg-blue-100',
      'AE': 'bg-yellow-100',
      'BE': 'bg-red-100'
    };
    return classes[grade] || 'bg-gray-100';
  }

  viewStudent(studentId: number) {
    console.log('View student:', studentId);
    // TODO: Navigate to student detail view
  }

  onYearChange(year: string) {
    this.selectedYear.set(year);
    // TODO: Fetch data for selected year
  }

  onTermChange(term: string) {
    this.selectedTerm.set(term);
    // TODO: Fetch data for selected term
  }
}
