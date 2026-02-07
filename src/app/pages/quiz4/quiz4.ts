import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz4',
  imports: [CommonModule],
  templateUrl: './quiz4.html',
  styleUrls: ['./quiz4.css']
})
export class quiz4 {

  score = 3;

  showLove = false;
  showAngry = false;
  message = '';

  constructor(private router: Router) {}

  selectAnswer(answer: string) {

    // reset popups
    this.showLove = false;
    this.showAngry = false;

    if (answer === 'Teddy') {
      this.score++;
      this.message = 'Correct! You remember us so well 🥹💖';
      this.showLove = true;
    } else {
      this.message = 'Oops! Wrong answer 😡💔';
      this.showAngry = true;
    }

    // 👉 MOVE TO RESULT PAGE AFTER 1.2s
    setTimeout(() => {
      this.router.navigate(['/result'], {
        state: { score: this.score }
      });
    }, 1200);
  }
}
