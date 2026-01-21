import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../shared/layout/layout.component';
import { Router } from '@angular/router';

interface StudentGrade {
  id: string;
  name: string;
  rollNumber: string;
  profilePic: string;
  points: number;
  score?: number;
  comments?: string;
  grade: 'Exceeds Expectation' | 'Meets Expectation' | 'Approaching Expectation' | 'Below Expectation' | null;
  status: 'assessed' | 'pending';
}

interface StatCard {
  label: string;
  value: number;
  icon: string;
}

@Component({
  selector: 'app-grading',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './grading.component.html',
  styleUrl: './grading.component.css'
})
export class GradingComponent implements OnInit {
  darkTheme = signal(false);
  activeMenu = signal('class-management');
  
  // Statistics
  statisticsCards = signal<StatCard[]>([
    { label: 'Total Assessed', value: 35, icon: 'check-square' },
    { label: 'Total Pending Assessment', value: 23, icon: 'pen-nib' },
    { label: 'Average Points', value: 3, icon: 'chart-donut' }
  ]);

  // Student list
  students = signal<StudentGrade[]>([
    { id: '1', name: 'Peter Mwaniki', rollNumber: 'ADM/2025/001', profilePic: 'https://via.placeholder.com/64?text=PM', points: 4, grade: 'Exceeds Expectation', status: 'assessed' },
    { id: '2', name: 'Sarah Ochieng', rollNumber: 'ADM/2025/002', profilePic: 'https://via.placeholder.com/64?text=SO', points: 2, grade: 'Approaching Expectation', status: 'assessed' },
    { id: '3', name: 'Emmanuel Nkosi', rollNumber: 'ADM/2025/003', profilePic: 'https://via.placeholder.com/64?text=EN', points: 1, grade: 'Below Expectation', status: 'assessed' },
    { id: '4', name: 'Michael Chibale', rollNumber: 'ADM/2025/004', profilePic: 'https://via.placeholder.com/64?text=MC', points: 0, grade: null, status: 'pending' },
    { id: '5', name: 'Grace Atieno', rollNumber: 'ADM/2025/005', profilePic: 'https://via.placeholder.com/64?text=GA', points: 0, grade: null, status: 'pending' },
    { id: '6', name: 'David Mwangi', rollNumber: 'ADM/2025/006', profilePic: 'https://via.placeholder.com/64?text=DM', points: 0, grade: null, status: 'pending' },
    { id: '7', name: 'Lydia Akinyi', rollNumber: 'ADM/2025/007', profilePic: 'https://via.placeholder.com/64?text=LA', points: 0, grade: null, status: 'pending' }
  ]);

  // UI state
  selectedTab = signal('formative');
  selectedYear = signal('2025');
  selectedPeriod = signal('Term 3');
  selectedExam = signal('End of Term Exam');
  searchQuery = signal('');
  filteredStudents = signal<StudentGrade[]>([]);
  currentPage = signal(1);
  itemsPerPage = signal(10);

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateFilteredStudents();
  }

  onMenuChange(menu: string) {
    this.activeMenu.set(menu);
  }

  updateFilteredStudents() {
    const query = this.searchQuery().toLowerCase();
    const filtered = this.students().filter(student =>
      student.name.toLowerCase().includes(query) ||
      student.rollNumber.toLowerCase().includes(query)
    );
    this.filteredStudents.set(filtered);
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
    this.updateFilteredStudents();
  }

  selectGrade(studentId: string, grade: 'Exceeds Expectation' | 'Meets Expectation' | 'Approaching Expectation' | 'Below Expectation') {
    const students = this.students();
    const student = students.find(s => s.id === studentId);
    if (student) {
      student.grade = grade;
      // Calculate points based on grade
      switch (grade) {
        case 'Exceeds Expectation':
          student.points = 4;
          break;
        case 'Meets Expectation':
          student.points = 3;
          break;
        case 'Approaching Expectation':
          student.points = 2;
          break;
        case 'Below Expectation':
          student.points = 1;
          break;
      }
      student.status = 'assessed';
      this.students.set([...students]);
      this.updateFilteredStudents();
      this.updateStatistics();
    }
  }

  openAssessment(studentId: string) {
    // Navigate to assessment page
    console.log('Opening assessment for student:', studentId);
  }

  editGrade(studentId: string) {
    console.log('Edit grade for student:', studentId);
  }

  private updateStatistics() {
    const students = this.students();
    const assessed = students.filter(s => s.status === 'assessed').length;
    const pending = students.filter(s => s.status === 'pending').length;
    const totalPoints = students.reduce((sum, s) => sum + (s.points || 0), 0);
    const avgPoints = students.length > 0 ? Math.round(totalPoints / students.length * 10) / 10 : 0;

    const stats = this.statisticsCards();
    stats[0].value = assessed;
    stats[1].value = pending;
    stats[2].value = avgPoints;
    this.statisticsCards.set([...stats]);
  }

  getGradeBadgeClass(grade: string | null): string {
    switch (grade) {
      case 'Exceeds Expectation':
        return 'badge-success';
      case 'Meets Expectation':
        return 'badge-info';
      case 'Approaching Expectation':
        return 'badge-warning';
      case 'Below Expectation':
        return 'badge-error';
      default:
        return '';
    }
  }

  getGradeBadgeStyle(grade: string | null): { background?: string; color?: string } {
    switch (grade) {
      case 'Exceeds Expectation':
        return { background: '#ebffee', color: '#36a8b7' };
      case 'Meets Expectation':
        return { background: '#e3f2fd', color: '#1976d2' };
      case 'Approaching Expectation':
        return { background: '#fff9eb', color: '#866000' };
      case 'Below Expectation':
        return { background: '#fff6f5', color: '#ba1a1a' };
      default:
        return {};
    }
  }

  // Pagination methods
  getPaginatedStudents(): StudentGrade[] {
    const page = this.currentPage();
    const perPage = this.itemsPerPage();
    const start = (page - 1) * perPage;
    return this.filteredStudents().slice(start, start + perPage);
  }

  getTotalPages(): number {
    const perPage = this.itemsPerPage();
    return Math.ceil(this.filteredStudents().length / perPage);
  }

  goToPage(page: number) {
    const maxPage = this.getTotalPages();
    if (page >= 1 && page <= maxPage) {
      this.currentPage.set(page);
    }
  }

  nextPage() {
    const maxPage = this.getTotalPages();
    if (this.currentPage() < maxPage) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }

  min(a: number, b: number): number {
    return Math.min(a, b);
  }
}
