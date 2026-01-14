import { Component } from '@angular/core';
import { PollListComponent } from '../../components/PollListComponent/poll-list.component';

@Component({
  selector: 'app-polls-page',
  standalone: true,
  imports: [PollListComponent],
  template: `<app-poll-list />`,
})
export class PollsPage {}
