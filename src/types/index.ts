export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  color: string; // hex color code
}

export interface Chore {
  id: string;
  title: string;
  description?: string;
  assignedTo: string; // TeamMember id
  dueDate: Date;
  completed: boolean;
  recurring?: RecurrencePattern;
  createdAt: Date;
  completedAt?: Date;
}

export interface RecurrencePattern {
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
  endDate?: Date;
  daysOfWeek?: number[]; // 0-6 for weekly patterns
}

export interface ChoreWithMember extends Chore {
  assignedMember: TeamMember;
}
