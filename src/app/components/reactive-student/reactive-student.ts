import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

type ApiResponse<T> = { data: T; message?: string };

export interface StudentDto {
  id: string;
  name: string;
  isGraduated: boolean;
  course: string[];
  gender: string;
  age: number;
}

type StudentFormGroup = FormGroup<{
  id: FormControl<string>;
  name: FormControl<string>;
  isGraduated: FormControl<boolean>;
  courseText: FormControl<string>; // UI text; will be split/join
  gender: FormControl<string>;
  age: FormControl<number>;
}>;

@Component({
  selector: 'app-reactive-student',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-student.html',
  styleUrls: ['./reactive-student.css']
})
export class ReactiveStudent implements OnInit {
  private readonly http = inject(HttpClient);

  // Minimal object used only for the button label in the template
  studentObj: Pick<StudentDto, 'id'> = { id: '' };

  studentForm: StudentFormGroup = new FormGroup({
    id: new FormControl('', { nonNullable: true }),
    name: new FormControl('', { nonNullable: true }),
    isGraduated: new FormControl(false, { nonNullable: true }),
    courseText: new FormControl('', { nonNullable: true }),
    gender: new FormControl('Male', { nonNullable: true }),
    age: new FormControl(0, { nonNullable: true })
  });

  studentList: StudentDto[] = [];

  ngOnInit(): void {
    this.getStudents();
  }

  private parseCourses(text: string): string[] {
    return text.split(',').map(c => c.trim()).filter(c => c.length > 0);
  }

  private joinCourses(arr: unknown): string {
    return Array.isArray(arr) ? (arr as string[]).join(', ') : '';
  }

  getStudents(): void {
    this.http
      .get<ApiResponse<StudentDto[]>>('http://localhost:5001/api/Students')
      .subscribe({
        next: res => {
          this.studentList = Array.isArray(res?.data) ? res.data : [];
        },
        error: err => console.error(err?.message ?? err)
      });
  }

  onSavestudent(): void {
    const v = this.studentForm.getRawValue();
    const payload: StudentDto = {
      id: v.id,
      name: v.name,
      isGraduated: v.isGraduated,
      course: this.parseCourses(v.courseText),
      gender: v.gender,
      age: Number(v.age ?? 0)
    };

    const req$ = payload.id
      ? this.http.put<ApiResponse<unknown>>(`http://localhost:5001/api/Students/${payload.id}`, payload)
      : this.http.post<ApiResponse<unknown>>('http://localhost:5001/api/Students', payload);

    req$.subscribe({
      next: res => {
        if (res?.message) alert(res.message);
        this.getStudents();
        this.resetForm();
      },
      error: err => console.error(err?.message ?? err)
    });
  }

  resetForm(): void {
    this.studentForm.reset({
      id: '',
      name: '',
      isGraduated: false,
      courseText: '',
      gender: 'Male',
      age: 0
    });
    this.studentObj.id = ''; // keeps the Save/Update label correct
  }

  onEditStudent(student: StudentDto): void {
    this.studentForm.patchValue({
      id: student.id ?? '',
      name: student.name ?? '',
      isGraduated: !!student.isGraduated,
      courseText: this.joinCourses(student.course),
      gender: student.gender ?? 'Male',
      age: Number(student.age ?? 0)
    });
    this.studentObj.id = student.id ?? '';
  }

  onDeleteStudent(studentId: string): void {
    this.http
      .delete<ApiResponse<unknown>>(`http://localhost:5001/api/Students/${studentId}`)
      .subscribe({
        next: res => {
          if (res?.message) alert(res.message);
          this.getStudents();
          this.resetForm();
        },
        error: err => console.error(err?.message ?? err)
      });
  }
}
