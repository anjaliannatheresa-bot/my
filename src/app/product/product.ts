import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterModule],   // 👈 THIS FIXES IT
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {}
