import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz1.html',
  styleUrls: ['./quiz1.css']
})
export class quiz1 {

  score = 0;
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
    this.message = 'Aww You remembered 💖';

    // Go to next page after fade
    setTimeout(() => {
      this.showLove = false;
      this.router.navigate(['/quiz2']); // 👈 next page route
    }, 2500);

  } else {
    this.showAngry = true;
    this.message = 'How could you forget?Try again 😡';

    setTimeout(() => {
      this.showAngry = false;
    }, 2500);
  }
}

  }

