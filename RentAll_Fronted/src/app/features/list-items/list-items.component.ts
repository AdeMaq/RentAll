import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { NgFor, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-items',
  imports: [NgFor, NgClass, RouterLink],
  templateUrl: './list-items.component.html',
  styleUrls: ['./list-items.component.css']
})
export class ListItemsComponent implements OnInit {
  constructor(private http: HttpClient, private authService: AuthService, private route: Router) {}

  itemlist: any[] = [];
  bookings: any[] = [];

  ngOnInit() {
    const ownerId = Number(this.authService.getUserId());

    this.http.get<any[]>(`https://localhost:7122/api/Equipment/owner/${ownerId}`).subscribe({
      next: (data) => {
        this.itemlist = data;

        this.http.get<any[]>(`https://localhost:7122/api/Booking/owner/${ownerId}`).subscribe({
          next: (bookingData) => {
            this.bookings = bookingData;
          },
          error: (err) => console.error('Failed to load bookings', err)
        });
      },
      error: (error) => console.error('Failed to load items', error)
    });
  }

  getItemStatus(itemId: number): string {
    const booking = this.bookings.find(
      b => b.equipmentId === itemId &&
           b.status !== 'Cancelled' &&
           b.status !== 'Rejected'
    );

    if (!booking) return 'Available';
    if (booking.status === 'Accepted') return 'Rented';
    if (booking.status === 'Pending') return 'Pending';

    return 'Available';
  }

  delete(id: number) {
    this.http.delete(`https://localhost:7122/api/Equipment/${id}`).subscribe({
      next: () => {
        this.itemlist = this.itemlist.filter(x => x.id !== id);
      },
      error: (err) => console.error('Delete failed', err)
    });
  }
}