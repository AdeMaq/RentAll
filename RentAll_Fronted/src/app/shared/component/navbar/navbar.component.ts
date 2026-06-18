import { Component } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink,NgIf],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(private autService:AuthService, private route:Router){}
  userName:string|null = null;
  loggedIn = false;
  ngOnInit(){
    this.autService.userName$.subscribe( name => {
      this.userName = name;
    });
    this.autService.isLoggedIn$.subscribe( name => {
      this.loggedIn = name;
    })
  }
  logout(){
    this.autService.logout();
    this.route.navigate(['/login']);
  }
}
