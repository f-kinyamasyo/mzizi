import { Component, signal, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  status: 'success' | 'error' | 'in-progress';
  progress?: number;
  error?: string;
}

interface FormData {
  title: string;
  totalMarks: number;
  description: string;
  publishDate: string;
  dueDate: string;
  expiryDate: string;
  resourceLink: string;
  recipientType: 'all' | 'individual';
  selectedStudents: string[];
}

@Component({
  selector: 'app-create-assignment',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './create-assignment.component.html',
  styleUrl: './create-assignment.component.css'
})
export class CreateAssignmentComponent {
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<FormData>();

  darkTheme = signal(false);
  activeMenu = signal('diary');

  // Accordion states
  expandedSection = signal<'details' | 'scheduling' | 'resources' | 'recipients'>('details');

  constructor(private router: Router) {}

  // Form data
  formData = signal<FormData>({
    title: '',
    totalMarks: 0,
    description: '',
    publishDate: '',
    dueDate: '',
    expiryDate: '',
    resourceLink: '',
    recipientType: 'all',
    selectedStudents: []
  });

  // Rich text toolbar state
  showToolbar = signal(true);

  // File uploads
  uploadedFiles = signal<UploadedFile[]>([]);

  // Available students for selection
  availableStudents = signal([
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
    { id: '3', name: 'Michael Johnson' },
    { id: '4', name: 'Sarah Williams' },
    { id: '5', name: 'David Brown' }
  ]);

  toggleSection(section: 'details' | 'scheduling' | 'resources' | 'recipients') {
    this.expandedSection.set(this.expandedSection() === section ? 'details' : section);
  }

  updateFormData(field: keyof FormData, value: any) {
    const current = this.formData();
    this.formData.set({ ...current, [field]: value });
  }

  onTitleChange(value: string) {
    this.updateFormData('title', value);
  }

  onMarksChange(value: number) {
    this.updateFormData('totalMarks', value);
  }

  incrementMarks() {
    const current = this.formData();
    this.updateFormData('totalMarks', current.totalMarks + 1);
  }

  decrementMarks() {
    const current = this.formData();
    if (current.totalMarks > 0) {
      this.updateFormData('totalMarks', current.totalMarks - 1);
    }
  }

  onDescriptionChange(value: string) {
    this.updateFormData('description', value);
  }

  onPublishDateChange(value: string) {
    this.updateFormData('publishDate', value);
  }

  onDueDateChange(value: string) {
    this.updateFormData('dueDate', value);
  }

  onExpiryDateChange(value: string) {
    this.updateFormData('expiryDate', value);
  }

  onResourceLinkChange(value: string) {
    this.updateFormData('resourceLink', value);
  }

  onRecipientTypeChange(type: 'all' | 'individual') {
    this.updateFormData('recipientType', type);
  }

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const newFile: UploadedFile = {
          id: Date.now() + i.toString(),
          name: file.name,
          size: file.size,
          status: 'success',
          progress: 100
        };
        this.uploadedFiles.update(files => [...files, newFile]);
      }
    }
  }

  removeFile(fileId: string) {
    this.uploadedFiles.update(files => files.filter(f => f.id !== fileId));
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }

  applyTextFormat(format: string) {
    // Placeholder for text formatting
    console.log('Apply format:', format);
  }

  cancelCreate() {
    this.router.navigate(['/diary']);
  }

  onMenuChange(menu: string) {
    // Handle menu change if needed
  }

  saveAssignment() {
    // Validate required fields
    const data = this.formData();
    if (!data.title || !data.dueDate || !data.publishDate || !data.expiryDate) {
      alert('Please fill in all required fields');
      return;
    }

    this.save.emit(data);
    this.router.navigate(['/diary']);
  }
}
