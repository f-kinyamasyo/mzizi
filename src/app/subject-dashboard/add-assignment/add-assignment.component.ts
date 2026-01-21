import { Component, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AssignmentForm {
  title: string;
  description: string;
  totalMarks: number;
  publishDate: string;
  dueDate: string;
  expiryDate: string;
  recipients: 'all' | 'individual';
}

@Component({
  selector: 'app-add-assignment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-assignment.component.html',
  styleUrl: './add-assignment.component.css'
})
export class AddAssignmentComponent {
  showDetails = signal(true);
  showScheduling = signal(true);
  showResources = signal(true);
  showRecipients = signal(true);

  form = signal<AssignmentForm>({
    title: '',
    description: '',
    totalMarks: 0,
    publishDate: '',
    dueDate: '',
    expiryDate: '',
    recipients: 'all'
  });

  uploadedFiles = signal<Array<{name: string; status: 'success' | 'error' | 'loading'}>>([]);

  cancel = output<void>();
  save = output<AssignmentForm>();

  onCancel() {
    this.cancel.emit();
  }

  onSave() {
    if (this.form().title.trim()) {
      this.save.emit(this.form());
    }
  }

  toggleSection(section: 'details' | 'scheduling' | 'resources' | 'recipients') {
    switch (section) {
      case 'details':
        this.showDetails.set(!this.showDetails());
        break;
      case 'scheduling':
        this.showScheduling.set(!this.showScheduling());
        break;
      case 'resources':
        this.showResources.set(!this.showResources());
        break;
      case 'recipients':
        this.showRecipients.set(!this.showRecipients());
        break;
    }
  }

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files).map((file: any) => ({
        name: file.name,
        status: 'success' as const
      }));
      this.uploadedFiles.set([...this.uploadedFiles(), ...newFiles]);
    }
  }

  removeFile(index: number) {
    const files = this.uploadedFiles();
    this.uploadedFiles.set([...files.slice(0, index), ...files.slice(index + 1)]);
  }

  updateForm(key: keyof AssignmentForm, value: any) {
    const current = this.form();
    this.form.set({ ...current, [key]: value });
  }
}
