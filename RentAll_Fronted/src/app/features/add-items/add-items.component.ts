import { Component } from '@angular/core';
import { FormGroup,FormControl,ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { ItemService } from '../../core/services/item.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-add-items',
  imports: [NgIf,ReactiveFormsModule],
  templateUrl: './add-items.component.html',
  styleUrl: './add-items.component.css'
})
export class AddItemsComponent {
  constructor(private http:HttpClient, private authService:AuthService, private route:Router,private activatedRoute: ActivatedRoute){}
  additemapi = "https://localhost:7122/api/Equipment";

  isEditMode = false;
  editItemId: number | null = null;

  item = new FormGroup({
    name: new FormControl('',Validators.required),
    description: new FormControl('',Validators.required),
    pricePerDay: new FormControl('',Validators.required)
  })

  seleceltedFile: File | null = null;
  imagePreview: string | null = null;

  ngOnInit() {

  const id = this.activatedRoute.snapshot.paramMap.get('id');

  if (id) {
    this.isEditMode = true;
    this.editItemId = Number(id);

    this.http.get(`https://localhost:7122/api/Equipment/${id}`)
      .subscribe((item: any) => {

        this.item.patchValue({
          name: item.name,
          description: item.description,
          pricePerDay: item.dailyRate
        });

        this.imagePreview = item.imageUrl;
      });
  }
}
  onFileSelected(event:any){
      const file = event.target.files[0];
      this.seleceltedFile = file;
      const reader = new FileReader();
      reader.onload = () =>{
        this.imagePreview = reader.result as string;
      };
      if(file){
        reader.readAsDataURL(file);
      }
  }

  onSubmit() {

    if (this.item.invalid) {
      this.item.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    formData.append('OwnerId',String(this.authService.getUserId()));
    formData.append('Name', String(this.item.value.name));
    formData.append('Description', String(this.item.value.description));
    formData.append('DailyRate', String(this.item.value.pricePerDay));
    formData.append('Image', this.seleceltedFile!);
    if(this.isEditMode && this.editItemId){
      this.http.put(`${this.additemapi}/${this.editItemId}`,formData).subscribe(
        {
          next:(res) =>{
            console.log('Item updated successfully',res);
            this.route.navigate(['/listitem']);
          },
          error:(err) =>{
            console.log('Update failed',err)
          }
        }
      );
    }else{
      this.http.post(this.additemapi,formData).subscribe(
        {
          next:(response) => {
            console.log('Item added successfully',response);
            this.route.navigate(['/listitem']);
          },
          error:(error) =>{
            console.log("Failed to add item",error);
          }
        }
      );
    }
    /*
    this.http.post(this.additemapi,formData).subscribe(
      {
        next:(response) => {
          console.log("item added Successfully",response)
          this.route.navigate(['/listitem']);
        },
        error:(error) => {
          console.log("failed ot add item",error)
        }
      }
    );*/

  }

  loadItemForEdit(item: any) {

  this.isEditMode = true;
  this.editItemId = item.id;

  this.item.patchValue({
    name: item.name,
    description: item.description,
    pricePerDay: item.dailyRate
  });

  this.imagePreview = item.imageUrl; // show existing image
}
}
