import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LayoutComponent } from '../shared/layout/layout.component';
import { AddSchemeOfWorkComponent } from './add-scheme-of-work/add-scheme-of-work.component';

interface WorkPlanItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'Approved' | 'Rejected' | 'Draft' | 'Pending Approval';
  week: string;
  term: string;
  year: number;
  progress?: number;
}

interface LessonItem {
  id: string;
  topic: string;
  subtopic: string;
  taughtDate: string;
  learningOutcomesCompleted: number;
  totalLearningOutcomes: number;
}

@Component({
  selector: 'app-workplan',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent, AddSchemeOfWorkComponent],
  templateUrl: './workplan.component.html',
  styleUrls: ['./workplan.component.css']
})
export class WorkplanComponent {
  activeTab = signal<'scheme' | 'lesson'>('scheme');
  activeView = signal<'list' | 'add'>('list'); // Control between list and add form
  activeMenu = signal('teaching');
  darkTheme = signal(false);
  searchQuery = signal('');
  showAddSchemeModal = signal(false);

  constructor(private router: Router) {}

  workPlanItems = signal<WorkPlanItem[]>([
    {
      id: '1',
      title: 'Grammar',
      subtitle: 'Verbs',
      status: 'Approved',
      week: 'Week 1',
      term: 'Term 1',
      year: 2025,
      progress: 20
    },
    {
      id: '2',
      title: 'Grammar Worksheet',
      subtitle: 'Nouns',
      status: 'Rejected',
      week: 'Week 1',
      term: 'Term 1',
      year: 2025
    },
    {
      id: '3',
      title: 'Literature',
      subtitle: 'Poems',
      status: 'Draft',
      week: 'Week 1',
      term: 'Term 1',
      year: 2025
    },
    {
      id: '4',
      title: 'Creative Writing',
      subtitle: 'My Favourite Animal',
      status: 'Pending Approval',
      week: 'Week 1',
      term: 'Term 1',
      year: 2025
    },
    {
      id: '5',
      title: 'Literature',
      subtitle: 'Novels',
      status: 'Draft',
      week: 'Week 2',
      term: 'Term 1',
      year: 2025
    },
    {
      id: '6',
      title: 'Literature',
      subtitle: 'Essays',
      status: 'Draft',
      week: 'Week 3',
      term: 'Term 1',
      year: 2025
    }
  ]);

  lessonItems = signal<LessonItem[]>([
    {
      id: '1',
      topic: 'Grammar',
      subtopic: 'Verbs',
      taughtDate: 'Taught 2 Days Ago',
      learningOutcomesCompleted: 4,
      totalLearningOutcomes: 4
    },
    {
      id: '2',
      topic: 'Literature',
      subtopic: 'Poems',
      taughtDate: 'Taught 2 Days Ago',
      learningOutcomesCompleted: 4,
      totalLearningOutcomes: 4
    },
    {
      id: '3',
      topic: 'Grammar Worksheet',
      subtopic: 'Nouns',
      taughtDate: 'Taught 2 Days Ago',
      learningOutcomesCompleted: 4,
      totalLearningOutcomes: 4
    },
    {
      id: '4',
      topic: 'Creative Writing',
      subtopic: 'My Favourite Animal',
      taughtDate: 'Taught 2 Days Ago',
      learningOutcomesCompleted: 4,
      totalLearningOutcomes: 4
    }
  ]);

  // Lesson Tracker Stats
  totalLessonsLogged = signal(35);
  mostTaughtTopic = signal('Grammer');
  lessonCompletionRate = signal(85);

  getStatusColor(status: string): string {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700';
      case 'Rejected':
        return 'bg-red-100 text-red-700';
      case 'Draft':
        return 'bg-gray-100 text-gray-600';
      case 'Pending Approval':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  }

  setActiveTab(tab: 'scheme' | 'lesson'): void {
    this.activeTab.set(tab);
  }

  onSearch(): void {
    // Implement search functionality
    console.log('Searching for:', this.searchQuery());
  }

  viewItem(item: WorkPlanItem): void {
    console.log('Viewing item:', item);
  }

  submitItem(item: WorkPlanItem): void {
    console.log('Submitting item:', item);
  }

  editItem(item: WorkPlanItem): void {
    console.log('Editing item:', item);
  }

  deleteItem(id: string): void {
    console.log('Deleting item:', id);
  }

  addNewItem(): void {
    console.log('Adding new work plan item');
  }

  navigateToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  navigateToWorkplan(): void {
    this.router.navigate(['/workplan']);
  }

  navigateToDiary(): void {
    this.router.navigate(['/diary']);
  }

  navigateToAttendance(): void {
    this.router.navigate(['/attendance']);
  }

  navigateToGrading(): void {
    this.router.navigate(['/grading']);
  }

  navigateToReports(): void {
    this.router.navigate(['/reports']);
  }

  navigateToAssessment(): void {
    this.router.navigate(['/assessment']);
  }

  navigateToSnapplify(): void {
    this.router.navigate(['/snapplify']);
  }

  navigateToLohoLearning(): void {
    this.router.navigate(['/loho-learning']);
  }

  navigateToDals(): void {
    this.router.navigate(['/dals']);
  }

  openAddSchemeModal(): void {
    this.activeView.set('add');
  }

  closeAddSchemeModal(): void {
    this.activeView.set('list');
  }

  onAddSchemeSubmit(formData: any): void {
    console.log('Form submitted:', formData);
    // Add the new work plan item to the list
    const newItem: WorkPlanItem = {
      id: Date.now().toString(),
      title: formData.strand,
      subtitle: formData.subStrand,
      status: 'Draft',
      week: formData.week || 'TBD',
      term: formData.period,
      year: parseInt(formData.year),
      progress: 0
    };
    
    const currentItems = this.workPlanItems();
    this.workPlanItems.set([newItem, ...currentItems]);
    this.closeAddSchemeModal();
  }
}
