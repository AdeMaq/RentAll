import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [NgFor, NgIf, NgClass, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(private http: HttpClient) { }

  ItemList: any[] = [];
  activeBookings: any[] = [];
  showModal = false;
  selectedItem: any = null;

  bookingForm = new FormGroup({
    EquipmentId: new FormControl(0, Validators.required),
    RenterName: new FormControl('', Validators.required),
    Email: new FormControl('', [Validators.required, Validators.email]),
    PhoneNumber: new FormControl('', Validators.required),
    Address: new FormControl(''),
    StartDate: new FormControl('', Validators.required),
    EndDate: new FormControl('', Validators.required)
  });

  ngOnInit() {
    this.http.get<any[]>('https://localhost:7122/api/Equipment').subscribe({
      next: (response) => this.ItemList = response,
      error: (err) => console.error('Failed to load equipments', err)
    });

    this.http.get<any[]>('https://localhost:7122/api/Booking').subscribe({
      next: (response) => {
        this.activeBookings = response.filter((b: any) => b.status === 'Accepted');
      },
      error: (err) => console.error('Failed to load bookings', err)
    });
  }

  getDaysUntilAvailable(item: any): string {
    if (item.isAvailable) return 'Available';

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const booking = this.activeBookings.find(
      (b: any) => b.equipmentId === item.id
    );

    if (!booking) return 'Unavailable';

    const rawEnd = booking.endDate ?? booking.EndDate;
    if (!rawEnd) return 'Unavailable';

    const endDate = new Date(rawEnd);
    if (isNaN(endDate.getTime())) return 'Unavailable';

    endDate.setHours(0, 0, 0, 0);

    const diffMs = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'Available Soon';
    if (diffDays === 1) return 'Available tomorrow';
    return `Available in ${diffDays} days`;
  }

  openRentModal(item: any) {
    this.selectedItem = item;
    this.bookingForm.patchValue({ EquipmentId: item.id });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedItem = null;
    this.bookingForm.reset({ EquipmentId: 0 });
  }

  submitBooking() {
    this.http.post('https://localhost:7122/api/Booking', this.bookingForm.value)
      .subscribe({
        next: () => {
          alert('Rent request sent successfully!');
          this.closeModal();
          this.ngOnInit();
        },
        error: (err) => {
          console.error('Failed to send booking request', err);
          alert('Failed to send the request!');
        }
      });
  }
}