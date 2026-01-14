export interface Poll {
  id: number;
  title: string;
  optionA: string;
  optionB: string;
  createdAt: string;
}

export interface CreatePollPayload {
  title: string;
  optionA: string;
  optionB: string;
}

