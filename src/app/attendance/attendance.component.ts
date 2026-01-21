import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../shared/layout/layout.component';
import { Router } from '@angular/router';

interface StudentAttendance {
  id: string;
  name: string;
  rollNumber: string;
  profilePic: string;
  status: 'present' | 'late' | 'absent' | null;
  reason?: string;
}

interface StatCard {
  label: string;
  value: number;
  icon: string;
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './attendance.component.html',
  styleUrl: './attendance.component.css'
})
export class AttendanceComponent implements OnInit {
  darkTheme = signal(false);
  activeMenu = signal('class-management');
  
  // Statistics
  statisticsCards = signal<StatCard[]>([
    { label: 'Present Today', value: 30, icon: 'check-square' },
    { label: 'Absent Today', value: 5, icon: 'clock' },
    { label: 'Late Today', value: 3, icon: 'x-square' }
  ]);

  // Student list
  students = signal<StudentAttendance[]>([
    { id: '1', name: 'John Mwangi', rollNumber: 'ADM/2025/001', profilePic: 'https://via.placeholder.com/64?text=JM', status: 'present' },
    { id: '2', name: 'Grace Njeri', rollNumber: 'ADM/2025/002', profilePic: 'https://via.placeholder.com/64?text=GN', status: 'late' },
    { id: '3', name: 'David Kariuki', rollNumber: 'ADM/2025/003', profilePic: 'https://via.placeholder.com/64?text=DK', status: null },
    { id: '4', name: 'Sarah Kipchoge', rollNumber: 'ADM/2025/004', profilePic: 'https://via.placeholder.com/64?text=SK', status: 'absent' },
    { id: '5', name: 'Peter Ochieng', rollNumber: 'ADM/2025/005', profilePic: 'https://via.placeholder.com/64?text=PO', status: 'present' },
    { id: '6', name: 'Mary Wanjiru', rollNumber: 'ADM/2025/006', profilePic: 'https://via.placeholder.com/64?text=MW', status: null },
    { id: '7', name: 'James Kamau', rollNumber: 'ADM/2025/007', profilePic: 'https://via.placeholder.com/64?text=JK', status: 'present' }
  ]);

  // UI state
  selectedTab = signal('class-attendance');
  searchQuery = signal('');
  selectedStudents = signal<string[]>([]);
  showToast = signal(true);

  filteredStudents = signal<StudentAttendance[]>([]);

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

  setAttendanceStatus(studentId: string, status: 'present' | 'late' | 'absent') {
    const students = this.students();
    const student = students.find(s => s.id === studentId);
    if (student) {
      student.status = status;
      this.students.set([...students]);
      this.updateFilteredStudents();
      
      // Update statistics
      this.updateStatistics();
    }
  }

  clearAttendanceStatus(studentId: string) {
    const students = this.students();
    const student = students.find(s => s.id === studentId);
    if (student) {
      student.status = null;
      this.students.set([...students]);
      this.updateFilteredStudents();
      
      // Update statistics
      this.updateStatistics();
    }
  }

  toggleStudentSelection(studentId: string) {
    const selected = this.selectedStudents();
    const index = selected.indexOf(studentId);
    if (index > -1) {
      selected.splice(index, 1);
    } else {
      selected.push(studentId);
    }
    this.selectedStudents.set([...selected]);
  }

  isStudentSelected(studentId: string): boolean {
    return this.selectedStudents().includes(studentId);
  }

  submitAttendance() {
    const presentCount = this.students().filter(s => s.status === 'present').length;
    const absentCount = this.students().filter(s => s.status === 'absent').length;
    const lateCount = this.students().filter(s => s.status === 'late').length;
    
    console.log('Attendance submitted:', {
      present: presentCount,
      absent: absentCount,
      late: lateCount,
      students: this.students()
    });
    
    // TODO: Send to API
    alert('Attendance submitted successfully!');
  }

  closeToast() {
    this.showToast.set(false);
  }

  private updateStatistics() {
    const students = this.students();
    const present = students.filter(s => s.status === 'present').length;
    const absent = students.filter(s => s.status === 'absent').length;
    const late = students.filter(s => s.status === 'late').length;

    const stats = this.statisticsCards();
    stats[0].value = present;
    stats[1].value = absent;
    stats[2].value = late;
    this.statisticsCards.set([...stats]);
  }

  getStatusBadgeClass(status: string | null): string {
    switch (status) {
      case 'present':
        return 'badge-present';
      case 'late':
        return 'badge-late';
      case 'absent':
        return 'badge-absent';
      default:
        return '';
    }
  }

  getStatusBadgeText(status: string | null): string {
    switch (status) {
      case 'present':
        return 'Present';
      case 'late':
        return 'Late';
      case 'absent':
        return 'Absent';
      default:
        return '';
    }
  }

  getCurrentMonthYear(): string {
    return new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  }
}
