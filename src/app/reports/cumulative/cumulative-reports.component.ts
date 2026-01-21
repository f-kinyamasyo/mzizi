import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface PerformanceMetric {
  label: string;
  value: string;
  description: string;
  percentage: number;
  color: 'warning' | 'teal' | 'teal';
}

interface SubjectPerformanceData {
  label: string;
  score: number;
  targeted: number;
}

interface StrandPerformance {
  rank: number;
  name: string;
  percentage: number;
  type: 'strength' | 'support';
}

interface SubjectAnalysis {
  subject: string;
  assessment: string;
  percentage: number;
  type: 'ae' | 'me' | 'ae';
  description: string;
  topStrands: StrandPerformance[];
  lowestStrands: StrandPerformance[];
}

@Component({
  selector: 'app-cumulative-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './cumulative-reports.component.html',
  styleUrls: ['./cumulative-reports.component.css']
})
export class CumulativeReportsComponent implements OnInit {
  // Filter signals
  selectedYear = signal('2025');
  selectedTerm = signal('Term 3');
  selectedCompareBy = signal('Year');
  compareYear1 = signal('2024');
  compareYear2 = signal('2025');
  selectedExamType = signal('End of Term Exam');

  // Performance metrics
  performanceMetrics = signal<PerformanceMetric[]>([
    {
      label: 'Scheme of Work Coverage',
      value: '96%',
      description: '1 of 8 topics completed',
      percentage: 96,
      color: 'warning'
    },
    {
      label: 'Assignment Submission',
      value: '96%',
      description: '24/25 students',
      percentage: 96,
      color: 'teal'
    },
    {
      label: 'Attendance Rate',
      value: '70%',
      description: '24/25 students',
      percentage: 70,
      color: 'teal'
    }
  ]);

  // Year-over-year comparison data
  yearOverYearData = signal<SubjectPerformanceData[]>([
    { label: 'P1 Opener', score: 72, targeted: 80 },
    { label: 'P1 Mid Term', score: 75, targeted: 80 },
    { label: 'P1 End Term', score: 78, targeted: 80 },
    { label: 'P2 Opener', score: 76, targeted: 80 },
    { label: 'P2 Mid Term', score: 74, targeted: 80 },
    { label: 'P2 End Term', score: 80, targeted: 80 }
  ]);

  // Subject performance chart data
  subjectPerformanceData = signal<SubjectPerformanceData[]>([
    { label: 'English', score: 75, targeted: 80 }
  ]);

  // Subject analysis
  subjectAnalysis = signal<SubjectAnalysis>({
    subject: 'Literacy Activities (English)',
    assessment: '75%',
    percentage: 75,
    type: 'ae',
    description: 'Requires additional support and intervention to meet expected competencies',
    topStrands: [
      { rank: 1, name: 'Listening & Speaking', percentage: 92, type: 'strength' },
      { rank: 2, name: 'Pre-Reading', percentage: 88, type: 'strength' },
      { rank: 3, name: 'Print Awareness', percentage: 85, type: 'strength' },
      { rank: 4, name: 'Letter Recognition', percentage: 84, type: 'strength' },
      { rank: 5, name: 'Phonemic Awareness', percentage: 82, type: 'strength' }
    ],
    lowestStrands: [
      { rank: 1, name: 'Pre-Writing', percentage: 68, type: 'support' },
      { rank: 2, name: 'Letter Formation', percentage: 71, type: 'support' },
      { rank: 3, name: 'Sound Blending', percentage: 73, type: 'support' },
      { rank: 4, name: 'Sentence Construction', percentage: 74, type: 'support' },
      { rank: 5, name: 'Vocabulary Development', percentage: 76, type: 'support' }
    ]
  });

  ngOnInit(): void {
    // Initialize component
  }

  // Helper methods
  getBarFillPercentage(value: number, max: number = 100): number {
    return (value / max) * 100;
  }

  getStrandColor(percentage: number): string {
    if (percentage >= 80) return '#2d874e';
    if (percentage >= 70) return '#36a8b7';
    if (percentage >= 60) return '#e6b538';
    return '#de3730';
  }

  getAssessmentBadgeClass(type: string): string {
    if (type === 'ae') return 'bg-[#fce4e7] text-[#e7187f]';
    if (type === 'me') return 'bg-[#e0f2f1] text-[#36a8b7]';
    return 'bg-[#fff3e0] text-[#fd7402]';
  }

  onMenuChange(): void {
    // Handle menu changes
  }
}
