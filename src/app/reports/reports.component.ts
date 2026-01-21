import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from '../shared/layout/layout.component';
import { Router } from '@angular/router';

interface ReportCard {
  id: string;
  title: string;
  description: string;
  value: string | number;
  label: string;
  iconType: 1 | 2 | 3 | 4 | 5 | 6;
  bgColor: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, LayoutComponent],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  darkTheme = signal(false);
  activeMenu = signal('class-management');

  reportCards = signal<ReportCard[]>([
    {
      id: '1',
      title: 'Cumulative Report',
      description: 'Comprehensive metrics, trends, and analytics',
      value: '85%',
      label: 'Class Average this term',
      iconType: 1,
      bgColor: '#dbeafe'
    },
    {
      id: '2',
      title: 'Consolidated Students Report',
      description: 'Individual student performance rankings',
      value: 38,
      label: 'Students',
      iconType: 2,
      bgColor: '#f3e8ff'
    },
    {
      id: '3',
      title: 'Subject Grade analysis',
      description: 'Detailed breakdown by learning strands',
      value: 4,
      label: 'Strands',
      iconType: 3,
      bgColor: '#fce7f3'
    },
    {
      id: '4',
      title: 'Missing Marks Report',
      description: 'Identify and enter incomplete assessments',
      value: 7,
      label: 'Missing Entries',
      iconType: 4,
      bgColor: '#ffe2e2'
    },
    {
      id: '5',
      title: 'Assignments Report',
      description: 'English assignments overview',
      value: 8,
      label: 'Active',
      iconType: 6,
      bgColor: '#fff1e6'
    },
    {
      id: '6',
      title: 'Attendance Report',
      description: 'Terra system attendance data',
      value: '94%',
      label: 'This Week',
      iconType: 5,
      bgColor: '#dcfce7'
    }
  ]);

  constructor(private router: Router) {}

  ngOnInit() {
    // Component initialization
  }

  onMenuChange(menu: string) {
    this.activeMenu.set(menu);
  }

  openReport(reportId: string) {
    if (reportId === '1') {
      this.router.navigate(['/reports/cumulative']);
    } else if (reportId === '2') {
      this.router.navigate(['/reports/consolidated']);
    } else if (reportId === '3') {
      this.router.navigate(['/reports/subject-grade-analysis']);
    } else if (reportId === '4') {
      this.router.navigate(['/reports/missing-marks']);
    } else if (reportId === '5') {
      this.router.navigate(['/reports/assignments']);
    } else if (reportId === '6') {
      this.router.navigate(['/reports/attendance']);
    } else {
      console.log('Opening report:', reportId);
      // Navigate to report details page for other reports
    }
  }

  getIconColor(iconType: number): string {
    const colors: Record<number, string> = {
      1: '#0068a4',
      2: '#6d3fc0',
      3: '#e7187f',
      4: '#de3730',
      5: '#2d874e',
      6: '#fd7402'
    };
    return colors[iconType] || '#36a8b7';
  }
}
