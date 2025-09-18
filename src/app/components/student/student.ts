import { HttpClient } from '@angular/common/http';
import { OnInit,Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class Student implements OnInit {
  http = inject(HttpClient);
  studentList: any[] = [];
  studentObj: any = {
    id: '',
    name: '',
    isGraduated: false,
    course: [] as string[], // <-- change to array
    gender: 'Male',
    age: 0
  };

  
  constructor() {

  }
  ngOnInit() {
    this.getStudents();
  }
  getStudents(){
    this.http.get('http://localhost:5001/api/Students').subscribe((response:any)=>{
      console.log(response);
      this.studentList = response.data as any[];
    });
  }
  onSavestudent(){
    if(this.studentObj.id){
      //update
      this.http.put(`http://localhost:5001/api/Students/${this.studentObj.id}`,this.studentObj).subscribe({
        next:(response:any)=>{
          console.log(response);
          alert(response.message);
          this.getStudents();
          this.resetForm();
        },
        error:(error)=>{
          console.log(error.message);
        }
      });
    }
    else{
        this.http.post('http://localhost:5001/api/Students',this.studentObj).subscribe({
        next:(response:any)=>{
          console.log(response);
          alert(response.message);
          this.getStudents();
          this.resetForm();
        },
        error:(error)=>{
          console.log(error.message);
        }
      });
    }
  }
  resetForm() {
    this.studentObj = {
      id: '',
      name: '',
      isGraduated: false,
      course: [] as string[], // <-- change to array
      gender: 'Male',
      age: 0
    };
  }
  onEditStudent(student: any){
    this.studentObj = { ...student };//spread operator
    this.studentObj.course = Array.isArray(student.course) ? [...student.course] : [];
    }
  onDeleteStudent(studentId: string){
    this.http.delete(`http://localhost:5001/api/Students/${studentId}`).subscribe({
      next:(response:any)=>{
        console.log(response);
        alert(response.message);
        this.getStudents();
        this.resetForm();
      },
      error:(error)=>{
        console.log(error.message);
      }
    });
  }
  onCourseInputChange(value: string): void {
    this.studentObj.course = value
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);
  }
}
