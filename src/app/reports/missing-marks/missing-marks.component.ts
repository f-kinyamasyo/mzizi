import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LayoutComponent } from '../../shared/layout/layout.component';

interface MissingMarkEntry {
  id: number;
  admNo: string;
  studentName: string;
  subject: string;
  count: number;
}

interface MetricCard {
  label: string;
  value: string | number;
  description: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-missing-marks',
  standalone: true,
  imports: [CommonModule, FormsModule, LayoutComponent],
  templateUrl: './missing-marks.component.html',
  styleUrls: ['./missing-marks.component.css']
})
export class MissingMarksComponent implements OnInit {
  selectedYear = signal<string>('2025');
  selectedTerm = signal<string>('Term 3');
  searchQuery = signal<string>('');

  metrics = signal<MetricCard[]>([
    {
      label: '4',
      value: 4,
      description: 'Students Affected',
      icon: 'users',
      color: '#36a8b7'
    },
    {
      label: '4',
      value: 4,
      description: 'Total Missing Entries',
      icon: 'checkmark',
      color: '#36a8b7'
    },
    {
      label: '69%',
      value: '69%',
      description: 'Completion Rate',
      icon: 'flag',
      color: '#36a8b7'
    }
  ]);

  missingMarkEntries = signal<MissingMarkEntry[]>([
    { id: 1, admNo: 'GF001', studentName: 'Akinyi Otieno', subject: 'English', count: 1 },
    { id: 2, admNo: 'GF006', studentName: 'Francis Omondi', subject: 'English', count: 1 }
  ]);

  filteredEntries = signal<MissingMarkEntry[]>([]);

  ngOnInit() {
    this.filterEntries();
  }

  filterEntries() {
    const query = this.searchQuery().toLowerCase();
    const data = this.missingMarkEntries();
    this.filteredEntries.set(
      data.filter(entry =>
        entry.studentName.toLowerCase().includes(query) ||
        entry.admNo.toLowerCase().includes(query) ||
        entry.subject.toLowerCase().includes(query)
      )
    );
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
    this.filterEntries();
  }

  onYearChange(year: string) {
    this.selectedYear.set(year);
    // TODO: Fetch data for selected year
  }

  onTermChange(term: string) {
    this.selectedTerm.set(term);
    // TODO: Fetch data for selected term
  }

  enterMark(entryId: number) {
    console.log('Enter mark for entry:', entryId);
    // TODO: Open modal or navigate to mark entry form
  }

  exportReport() {
    console.log('Exporting report...');
    // TODO: Implement export functionality
  }
}
