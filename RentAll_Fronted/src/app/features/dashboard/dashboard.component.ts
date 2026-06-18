import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { NgClass, CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, NgClass, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  constructor(private authService: AuthService, private http: HttpClient, private route: Router) {}

  userName: string | null = '';
  itemlist: any[] = [];
  bookingRequests: any[] = [];
  totalItems = 0;
  activeRentals = 0;
  pendingRequests = 0;
  totalEarnings = 0;

  ngOnInit() {
    this.userName = this.authService.getUserName();
    const ownerId = Number(this.authService.getUserId());

    this.http.get<any[]>(`https://localhost:7122/api/Equipment/owner/${ownerId}`).subscribe({
      next: (data) => {
        this.itemlist = data;
        this.totalItems = data.length;
        console.log('data loaded', data);
      },
      error: (error) => console.error('Failed to load data', error)
    });

    this.http.get<any[]>(`https://localhost:7122/api/Booking/owner/${ownerId}`).subscribe({
      next: (response) => {
        this.bookingRequests = response;
        this.activeRentals = response.filter(d => d.status === 'Accepted').length;
        this.pendingRequests = response.filter(d => d.status === 'Pending').length;
        this.totalEarnings = response
          .filter(b => b.status === 'Accepted')
          .reduce((sum, b) => sum + (b.totalPrice || 0), 0);
        console.log('Total Earnings:', this.totalEarnings);
        console.log('Active Rentals:', this.activeRentals);
        console.log('Pending Requests:', this.pendingRequests);
      },
      error: (err) => console.error('Failed to load bookings', err)
    });
  }

  getItemStatus(itemId: number): string {
    const booking = this.bookingRequests.find(
      b => b.equipmentId === itemId &&
           b.status !== 'Cancelled' &&
           b.status !== 'Rejected'
    );

    if (!booking) return 'Available';
    if (booking.status === 'Accepted') return 'Rented';
    if (booking.status === 'Pending') return 'Pending';

    return 'Available';
  }

  deleteItem(id: number) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    this.http.delete(`https://localhost:7122/api/Equipment/${id}`).subscribe({
      next: () => {
        console.log('Item deleted successfully');
        this.ngOnInit();
      },
      error: (err) => console.error('Failed to delete item', err)
    });
  }

  editItem(item: any) {
    console.log('EDIT CLICKED:');
    this.route.navigate(['/edit-item', item.id]);
  }
}