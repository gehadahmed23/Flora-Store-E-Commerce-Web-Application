import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { IUser } from '../../Models/iuser';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css',
    '../../../../public/css/shared-styles.css']
})
export class Profile implements OnInit {
  user: IUser | null = null;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
  }

  onLogout() {
    this.authService.Logout();
    this.router.navigate(['/login']);
  }

}
