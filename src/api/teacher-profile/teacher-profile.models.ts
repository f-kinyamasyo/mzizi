export interface TeacherProfile {
  staff_id: number;
  staff_name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  profile_pic_url: string;
  date_joined: string;
  staff_number: string;
  staff_gender: string;
  organization_name: string;
}

export interface TeacherQualifications {
  qualification_id: number;
  qualification_name: string;
  institution: string;
  year_obtained: number;
}

export interface TeacherSubjects {
  subject_id: number;
  subject_name: string;
  class_id: number;
  class_name: string;
}

export interface UpdateProfileRequest {
  phone?: string;
  email?: string;
  [key: string]: any;
}
