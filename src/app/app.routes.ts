import { Routes } from '@angular/router';
import { Student } from './components/student/student';
import { ReactiveStudent } from './components/reactive-student/reactive-student';

export const routes: Routes = [
    
    {
        path:'Students',
        component: Student
    },
    {
        path: 'Reactive-Student-Form',
        component: ReactiveStudent
    }
];
