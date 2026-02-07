import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result',
  imports: [CommonModule],
  templateUrl: './result.html',
  styleUrls: ['./result.css']
})
export class Result implements OnInit {

  score = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.score = history.state?.score ?? 0;
  }

  redeemDate() {
    this.router.navigate(['/date']);
  }
  
  tryAgain() {
    this.router.navigate(['/quiz4']);
  }
}
