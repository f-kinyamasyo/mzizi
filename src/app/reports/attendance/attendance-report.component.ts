import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface StudentAttendance {
  id: number;
  admNo: string;
  name: string;
  present: number;
  absent: number;
  late: number;
}

interface MetricCard {
  label: string;
  value: string | number;
  description: string;
  icon: string;
  color: string;
}

interface WeeklyData {
  day: string;
  present: number;
  absent: number;
  late: number;
}

@Component({
  selector: 'app-attendance-report',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './attendance-report.component.html',
  styleUrls: ['./attendance-report.component.css']
})
export class AttendanceReportComponent implements OnInit {
  selectedYear = signal<string>('2025');
  selectedTerm = signal<string>('Term 3');
  selectedWeek = signal<string>('Week 1');
  searchQuery = signal<string>('');

  metrics = signal<MetricCard[]>([
    {
      label: '30',
      value: 30,
      description: 'Present Today',
      icon: 'bookmark',
      color: '#10b981'
    },
    {
      label: '5',
      value: 5,
      description: 'Absent Today',
      icon: 'clock',
      color: '#f59e0b'
    },
    {
      label: '3',
      value: 3,
      description: 'Late Today',
      icon: 'flag',
      color: '#ef4444'
    },
    {
      label: '94%',
      value: '94%',
      description: 'Late Today',
      icon: 'pie',
      color: '#36a8b7'
    }
  ]);

  weeklyAttendanceData = signal<WeeklyData[]>([
    { day: 'Mon', present: 28, absent: 2, late: 3 },
    { day: 'Tue', present: 30, absent: 1, late: 2 },
    { day: 'Wed', present: 29, absent: 2, late: 2 },
    { day: 'Thu', present: 27, absent: 3, late: 3 },
    { day: 'Fri', present: 28, absent: 2, late: 3 },
    { day: 'Sat', present: 0, absent: 0, late: 0 }
  ]);

  studentAttendanceData = signal<StudentAttendance[]>([
    { id: 1, admNo: 'GF001', name: 'Akinyi Otieno', present: 4, absent: 0, late: 1 },
    { id: 2, admNo: 'GF002', name: 'Brian Kamau', present: 5, absent: 0, late: 1 },
    { id: 3, admNo: 'GF003', name: 'Catherine Wanjiru', present: 5, absent: 0, late: 0 },
    { id: 4, admNo: 'GF004', name: 'David Mwangi', present: 5, absent: 1, late: 0 },
    { id: 5, admNo: 'GF005', name: 'Esther Njeri', present: 4, absent: 1, late: 1 },
    { id: 6, admNo: 'GF006', name: 'Francis Omondi', present: 4, absent: 0, late: 1 },
    { id: 7, admNo: 'GF007', name: 'Grace Auma', present: 4, absent: 1, late: 0 },
    { id: 8, admNo: 'GF008', name: 'Hassan Mohamed', present: 4, absent: 0, late: 1 },
    { id: 9, admNo: 'GF009', name: 'Irene Chebet', present: 4, absent: 0, late: 0 },
    { id: 10, admNo: 'GF010', name: 'James Kipchoge', present: 4, absent: 1, late: 0 }
  ]);

  filteredStudents = signal<StudentAttendance[]>([]);

  ngOnInit() {
    this.filterStudents();
  }

  filterStudents() {
    const query = this.searchQuery().toLowerCase();
    const data = this.studentAttendanceData();
    this.filteredStudents.set(
      data.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.admNo.toLowerCase().includes(query)
      )
    );
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
    this.filterStudents();
  }

  onYearChange(year: string) {
    this.selectedYear.set(year);
    // TODO: Fetch data for selected year
  }

  onTermChange(term: string) {
    this.selectedTerm.set(term);
    // TODO: Fetch data for selected term
  }

  onWeekChange(week: string) {
    this.selectedWeek.set(week);
    // TODO: Fetch data for selected week
  }

  getBarHeight(value: number, max: number = 30): number {
    return (value / max) * 100;
  }

  exportReport() {
    console.log('Exporting attendance report...');
    // TODO: Implement export functionality
  }
}
