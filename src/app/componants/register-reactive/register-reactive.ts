import { JsonPipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { noDuplicatePhones } from '../../Validators/noDuplicatePhones';
import { NationalIdValidator } from '../../Validators/national-id-validator';
import { PhoneValidator } from '../../Validators/phone-validator';
import { PasswordMatchValidator } from '../../Validators/password-match-validator';
import { BookingListService } from '../../Service/booking-list-service';
import { IBooking } from '../../Models/ibooking';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-reactive',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, CommonModule, FormsModule],
  templateUrl: './register-reactive.html',
  styleUrl: './register-reactive.css',
})
export class RegisterReactive {
  myForm: FormGroup;
  currentPref: string = '';

  constructor(private fb: FormBuilder,
    private _BookingListService: BookingListService,
    private _Router: Router
  ) {
    this.myForm = fb.group({
      personalInfo: fb.group({
        fullName: ['', [Validators.required, Validators.minLength(3)]],
        nationalId: ['', [Validators.required, NationalIdValidator]],
        dateOfBirth: ['', [Validators.required]],
        gender: ['', [Validators.required]],
        phone: fb.array(
          [fb.control('', [Validators.required, PhoneValidator])],
          [noDuplicatePhones]
        ),
      }),
      stayInfo: fb.group({
        roomType: ['', [Validators.required]],
        checkIn: ['', [Validators.required]],
        nights: [1, [Validators.required, Validators.min(1)]],
        specialRequests: ['', [Validators.maxLength(200)]],
        preferences: fb.array([])
      }),
      credentials: fb.group({
        password: ['', [Validators.required,
        Validators.minLength(6),
        ]],
        confirmPassword: ['', [Validators.required]]
      },
        { validator: PasswordMatchValidator }
      )
    });
  }

  get Personal() { return this.myForm.get('personalInfo') as FormGroup; }
  get Stay() { return this.myForm.get('stayInfo') as FormGroup; }


  get FullName() { return this.myForm.get('personalInfo')!.get('fullName'); }
  get NationalId() { return this.Personal.get('nationalId'); }
  get DOB() { return this.Personal.get('dateOfBirth'); }
  get Gender() { return this.Personal.get('gender'); }
  get Phone() {
    return this.Personal.get('phone') as FormArray;
  }

  get RoomType() { return this.Stay.get('roomType'); }
  get CheckIn() { return this.Stay.get('checkIn'); }
  get Nights() { return this.Stay.get('nights'); }
  get Requests() { return this.Stay.get('specialRequests'); }
  get Preferences() {
    return this.Stay.get('preferences') as FormArray;
  }

  get Credentials() { return this.myForm.get('credentials') as FormGroup; }
  get Password() { return this.Credentials.get('password') }
  get ConfirmPassword() { return this.Credentials.get('confirmPassword') }

  submitForm(): void {
    if (this.myForm.valid) {
      const formData = this.myForm.value;

      const newBooking = {
        guestName: formData.personalInfo.fullName,
        roomNumber: Math.floor(Math.random() * 500),
        roomType: formData.stayInfo.roomType,
        checkIn: formData.stayInfo.checkIn,
        nights: formData.stayInfo.nights,
        phone: formData.personalInfo.phone[0],
        email: formData.credentials.email || 'no-email@gmail.com',
        Preferences: formData.stayInfo.preferences
      };

      this._BookingListService.AddBooking(newBooking);

      this.myForm.reset();
      this.Preferences.clear();
      this._Router.navigateByUrl("/booking")
    }
  }
  addPreference() {
    const value = this.currentPref.trim();
    if (value) {
      this.Preferences.push(this.fb.control(value, [Validators.required]));
      this.currentPref = '';
    }
  }

  removePreference(index: number) {
    this.Preferences.removeAt(index);
  }
  addPhone() {
    if (this.Phone.length < 3) {
      this.Phone.push(this.fb.control('', [
        Validators.required,
        PhoneValidator
      ])
      );
    }
  }

  removePhone(index: number) {
    if (this.Phone.length > 1) {
      this.Phone.removeAt(index);
    }
  }
}
