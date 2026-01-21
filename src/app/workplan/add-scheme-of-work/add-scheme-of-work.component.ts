import { Component, signal, Input, Output, EventEmitter, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface LearningOutcome {
  id: string;
  description: string;
}

interface SchemeOfWorkForm {
  year: string;
  period: string;
  week?: string;
  strand: string;
  subStrand: string;
  learningOutcomes: LearningOutcome[];
}

@Component({
  selector: 'app-add-scheme-of-work',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-scheme-of-work.component.html',
  styleUrl: './add-scheme-of-work.component.css'
})
export class AddSchemeOfWorkComponent {
  isOpen = signal(false);

  @Input()
  set isOpenInput(value: boolean | Signal<boolean>) {
    if (typeof value === 'boolean') {
      this.isOpen.set(value);
    } else {
      // It's a signal, extract its value
      this.isOpen.set(value());
    }
  }

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<SchemeOfWorkForm>();

  workplanDetailsExpanded = signal(true);
  
  form = signal<SchemeOfWorkForm>({
    year: '2025',
    period: 'Term 3',
    week: '',
    strand: 'Grammer',
    subStrand: 'Verbs',
    learningOutcomes: []
  });

  // Dropdown options
  years = ['2024', '2025', '2026', '2027'];
  periods = ['Term 1', 'Term 2', 'Term 3'];
  weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8', 'Week 9', 'Week 10'];
  strands = ['Grammer', 'Literature', 'Creative Writing', 'Speaking', 'Listening'];
  subStrands = ['Verbs', 'Nouns', 'Adjectives', 'Poems', 'Essays', 'Stories', 'Dialogues'];

  toggleWorkplanDetails(): void {
    this.workplanDetailsExpanded.set(!this.workplanDetailsExpanded());
  }

  addLearningOutcome(): void {
    const outcomes = this.form().learningOutcomes;
    outcomes.push({
      id: Date.now().toString(),
      description: ''
    });
    this.form.set({ ...this.form(), learningOutcomes: [...outcomes] });
  }

  removeLearningOutcome(id: string): void {
    const outcomes = this.form().learningOutcomes.filter(o => o.id !== id);
    this.form.set({ ...this.form(), learningOutcomes: outcomes });
  }

  updateLearningOutcome(id: string, description: string): void {
    const outcomes = this.form().learningOutcomes.map(o =>
      o.id === id ? { ...o, description } : o
    );
    this.form.set({ ...this.form(), learningOutcomes: outcomes });
  }

  deleteAllLearningOutcomes(): void {
    this.form.set({ ...this.form(), learningOutcomes: [] });
  }

  canDeleteAll(): boolean {
    return this.form().learningOutcomes.length > 0;
  }

  isSubmitDisabled(): boolean {
    const f = this.form();
    return !f.year || !f.period || !f.strand || !f.subStrand;
  }

  onCancel(): void {
    this.close.emit();
  }

  onSaveDraft(): void {
    // Save as draft logic
    console.log('Saving as draft:', this.form());
  }

  onSubmit(): void {
    if (!this.isSubmitDisabled()) {
      this.submit.emit(this.form());
    }
  }
}
