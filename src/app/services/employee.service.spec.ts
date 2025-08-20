import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  id?: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  userStatus?: number;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = 'https://petstore.swagger.io/v2/user';

  constructor(private http: HttpClient) {}

  addEmployee(employee: Employee): Observable<any> {
    return this.http.post(this.apiUrl, employee);
  }

  getEmployee(username: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${username}`);
  }
}
