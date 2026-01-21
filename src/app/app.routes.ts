import { Routes } from '@angular/router';
import { PasswordLoginComponent } from './password-login/password-login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SubjectDashboardComponent } from './subject-dashboard/subject-dashboard.component';
import { WorkplanComponent } from './workplan/workplan.component';
import { DiaryComponent } from './diary/diary.component';
import { CreateAssignmentComponent } from './diary/create-assignment/create-assignment.component';
import { AttendanceComponent } from './attendance/attendance.component';
import { GradingComponent } from './grading/grading.component';
import { ReportsComponent } from './reports/reports.component';
import { CumulativeReportsComponent } from './reports/cumulative/cumulative-reports.component';
import { ConsolidatedReportComponent } from './reports/consolidated/consolidated-report.component';
import { SubjectGradeAnalysisComponent } from './reports/subject-grade-analysis/subject-grade-analysis.component';
import { MissingMarksComponent } from './reports/missing-marks/missing-marks.component';
import { AssignmentsReportComponent } from './reports/assignments/assignments-report.component';
import { AttendanceReportComponent } from './reports/attendance/attendance-report.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: PasswordLoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'subject-dashboard', component: SubjectDashboardComponent },
  { path: 'workplan', component: WorkplanComponent },
  { path: 'diary', component: DiaryComponent },
  { path: 'diary/create', component: CreateAssignmentComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'grading', component: GradingComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'reports/cumulative', component: CumulativeReportsComponent },
  { path: 'reports/consolidated', component: ConsolidatedReportComponent },
  { path: 'reports/subject-grade-analysis', component: SubjectGradeAnalysisComponent },
  { path: 'reports/missing-marks', component: MissingMarksComponent },
  { path: 'reports/assignments', component: AssignmentsReportComponent },
  { path: 'reports/attendance', component: AttendanceReportComponent },
  { path: '**', redirectTo: 'login' }
];
