import { Routes } from '@angular/router';
import { authGuard } from './keycloak/auth.guard';
import { HomePage } from './pages/HomePage/home.component';
import { PollDetailsPage } from './pages/PollDetailsPage/poll-details.component';
import { PollsPage } from './pages/PollsPage/poll.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'poll/:id',
    component: PollDetailsPage,
    canActivate: [authGuard],
  },
  {
    path: 'polls',
    component: PollsPage,
    canActivate: [authGuard],
  }
];
