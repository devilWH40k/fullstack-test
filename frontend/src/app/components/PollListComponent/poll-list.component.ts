import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { CreatePollPayload, Poll } from '../../entities/poll';

const BACKEND_BASE_PATH =
  ((import.meta as unknown as { env: { BACKEND_BASE_PATH?: string } }).env
    .BACKEND_BASE_PATH ?? '');

@Component({
  selector: 'app-poll-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poll-list.component.html',
  styleUrls: ['./poll-list.component.scss'],
})
export class PollListComponent implements OnInit {
  private readonly http = inject(HttpClient);

  polls: Poll[] = [];
  isLoading = false;
  errorMessage = '';

  isCreateModalOpen = false;
  newPoll: CreatePollPayload = {
    title: '',
    optionA: '',
    optionB: '',
  };

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.http.get<Poll[]>(`${BACKEND_BASE_PATH}/polls`).subscribe({
      next: (polls) => {
        this.polls = polls;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load polls', error);
        this.errorMessage = 'Failed to load polls. Please try again.';
        this.isLoading = false;
      },
    });
  }

  openCreateModal(): void {
    this.isCreateModalOpen = true;
  }

  closeCreateModal(): void {
    this.isCreateModalOpen = false;
    this.newPoll = {
      title: '',
      optionA: '',
      optionB: '',
    };
  }

  createPoll(): void {
    const { title, optionA, optionB } = this.newPoll;

    if (!title.trim() || !optionA.trim() || !optionB.trim()) {
      return;
    }

    this.http.post<Poll>(`${BACKEND_BASE_PATH}/polls`, this.newPoll).subscribe({
      next: (createdPoll) => {
        this.polls = [...this.polls, createdPoll];
        this.closeCreateModal();
      },
      error: (error) => {
        console.error('Failed to create poll', error);
        this.errorMessage = 'Failed to create poll. Please try again.';
      },
    });
  }
}
