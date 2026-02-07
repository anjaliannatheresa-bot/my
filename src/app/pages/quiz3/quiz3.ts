import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz3.html',
  styleUrls: ['./quiz3.css']
})
export class quiz3 {

  score = 2;
  correctAnswer = 'Teddy';

  showLove = false;
  showAngry = false;
  message = '';

  constructor(private router: Router) {}

  selectAnswer(answer: string) {
  // Reset popups
  this.showLove = false;
  this.showAngry = false;

  if (answer === 'Teddy') {
    this.score++;

    this.showLove = true;
    this.message = ' Aww You remembered 💖';

    // Go to next page after fade
    setTimeout(() => {
      this.showLove = false;
      this.router.navigate(['/quiz4']); // 👈 next page route
    }, 2500);

  } else {
    this.showAngry = true;
    this.message = 'you again..how could you forget 😡';

    setTimeout(() => {
      this.showAngry = false;
    }, 2500);
  }
}

  }

