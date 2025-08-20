
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="container">
      <div class="card">
        <h2>Create Employee (Petstore User)</h2>
        <form [formGroup]="form" (ngSubmit)="onSubmit()">

          <div class="form-group">
            <label>Username</label>
            <input class="input" formControlName="username" />
            <div class="error" *ngIf="submitted && form.controls['username'].invalid">
              Username is required
            </div>
          </div>

          <div class="form-group">
            <label>First Name</label>
            <input class="input" formControlName="firstName" />
            <div class="error" *ngIf="submitted && form.controls['firstName'].invalid">
              First Name is required
            </div>
          </div>

          <div class="form-group">
            <label>Last Name</label>
            <input class="input" formControlName="lastName" />
            <div class="error" *ngIf="submitted && form.controls['lastName'].invalid">
              Last Name is required
            </div>
          </div>

          <div class="form-group">
            <label>Email</label>
            <input class="input" formControlName="email" type="email" />
            <div class="error" *ngIf="submitted && form.controls['email'].invalid">
              Valid Email required
            </div>
          </div>

          <div class="form-group">
            <label>Password</label>
            <input class="input" formControlName="password" type="password" />
            <div class="error" *ngIf="submitted && form.controls['password'].invalid">
              Password is required
            </div>
          </div>

          <div class="form-group">
            <label>Phone</label>
            <input class="input" formControlName="phone" />
          </div>

          <button class="btn" type="submit">Submit</button>
        </form>
      </div>

      <div class="card">
        <h2>Find Employee</h2>
        <div class="search-group">
          <input class="input" [(ngModel)]="searchUsername" placeholder="Enter username" />
          <button class="btn" (click)="searchEmployee()">Search</button>
        </div>

        <div *ngIf="employee" class="result">
          <h3>Employee Found:</h3>
          <pre>{{ employee | json }}</pre>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #141414, #1f1f1f);
      padding: 20px;
    }

    .card {
      background: rgba(0, 0, 0, 0.85);
      color: #fff;
      padding: 30px;
      margin-bottom: 20px;
      border-radius: 8px;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.6);
    }

    h2 {
      margin-bottom: 20px;
      text-align: center;
      color: #e50914;
    }

    .form-group {
      margin-bottom: 15px;
      display: flex;
      flex-direction: column;
    }

    .input {
      padding: 12px;
      border-radius: 4px;
      border: 1px solid #333;
      background: #222;
      color: #fff;
      font-size: 14px;
    }

    .input:focus {
      outline: none;
      border-color: #e50914;
      background: #333;
    }

    .error {
      font-size: 12px;
      color: #e87c03;
      margin-top: 4px;
    }

    .btn {
      background: #e50914;
      border: none;
      padding: 12px;
      width: 100%;
      border-radius: 4px;
      color: #fff;
      font-size: 16px;
      cursor: pointer;
      margin-top: 10px;
    }

    .btn:hover {
      background: #f6121d;
    }

    .search-group {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
    }

    .result {
      background: #222;
      padding: 10px;
      border-radius: 4px;
    }
  `]
})
export class EmployeeFormComponent {
  form: FormGroup;
  submitted = false;
  searchUsername = '';
  employee: any;

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      phone: ['']
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.valid) {
      this.employeeService.addEmployee(this.form.value).subscribe({
        next: (res: any) => {
          alert('Employee created successfully!');
          console.log(res);
          this.form.reset();
          this.submitted = false;
        },
        error: (err: any) => {
          console.error(err);
          alert('Failed to create employee');
        }
      });
    }
  }

  searchEmployee() {
    if (!this.searchUsername) {
      alert('Please enter a username');
      return;
    }
    this.employeeService.getEmployee(this.searchUsername).subscribe({
      next: (res: any) => this.employee = res,
      error: (err: any) => {
        console.error(err);
        alert('Employee not found');
      }
    });
  }
}
