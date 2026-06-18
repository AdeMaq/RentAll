import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { NgFor,NgClass,CommonModule } from '@angular/common';
@Component({
  selector: 'app-bookingrequest',
  imports: [NgFor,NgClass],
  templateUrl: './bookingrequest.component.html',
  styleUrl: './bookingrequest.component.css'
})
export class BookingrequestComponent {
  constructor(private http: HttpClient, private authService: AuthService){}
  bookingRequests:any[]=[];
  ngOnInit(){
    const id = this.authService.getUserId();
    this.http.get<any[]>(`https://localhost:7122/api/Booking/owner/${id}`).subscribe({
      next:(response) => {
        console.log("Booking List loaded successfully!");
        this.bookingRequests = response;
      },
      error:(err) => {
        console.log('failed to load booking!');
        console.log(err);
      }
    })
  }
acceptBooking(id: any) {
  const body = {
    status: 'Accepted'
  };

  this.http.put(`https://localhost:7122/api/Booking/${id}/status`, body)
    .subscribe({
      next: (res) => {
        console.log('Booking accepted successfully');
        // refresh UI
        this.ngOnInit();
        alert('Booking accepted');
      },
      error: (err) => {
        console.error('Accept failed', err);
        alert('Failed to accept booking');
      }
    });
}
  rejectBooking(id:any){
    this.http.patch(`https://localhost:7122/api/Booking/${id}/cancel`, {})
    .subscribe({
      next: (res) => {
        console.log('Booking cancelled successfully');
        this.ngOnInit();
      },
      error: (err) => {
        console.error('Cancel failed', err);
      }
    });
    
  }
}
