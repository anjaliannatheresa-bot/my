import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-date',
  imports: [CommonModule],
  templateUrl: './date.html',
  styleUrls: ['./date.css']
})
export class date {

  noCount = 0;
  accepted = false;

  shrinkNo() {
    this.noCount++;
  }

  finalYes() {
    this.accepted = true;
  }
}
