'use client';

import { useState } from 'react';
import Calendar from '@/components/Calendar';
import TeamMemberManager from '@/components/TeamMemberManager';
import ChoreManager from '@/components/ChoreManager';
import { Chore, TeamMember, ChoreWithMember } from '@/types';

export default function Home() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      color: '#FF6B6B',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      color: '#4ECDC4',
    },
  ]);

  const [chores, setChores] = useState<Chore[]>([
    {
      id: '1',
      title: 'Clean kitchen',
      description: 'Sweep, mop, and wipe counters',
      assignedTo: '1',
      dueDate: new Date(2026, 4, 5),
      completed: false,
      recurring: { frequency: 'weekly' },
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'Organize storage room',
      assignedTo: '2',
      dueDate: new Date(2026, 4, 10),
      completed: false,
      createdAt: new Date(),
    },
    {
      id: '3',
      title: 'Water plants',
      assignedTo: '1',
      dueDate: new Date(2026, 4, 8),
      completed: false,
      recurring: { frequency: 'biweekly' },
      createdAt: new Date(),
    },
  ]);

  const [selectedChore, setSelectedChore] = useState<ChoreWithMember | null>(null);

  const getChoresWithMembers = (): ChoreWithMember[] => {
    return chores.map((chore) => ({
      ...chore,
      assignedMember:
        teamMembers.find((m) => m.id === chore.assignedTo) || ({} as TeamMember),
    }));
  };

  const handleAddMember = (member: TeamMember) => {
    setTeamMembers([...teamMembers, member]);
  };

  const handleRemoveMember = (memberId: string) => {
    setTeamMembers(teamMembers.filter((m) => m.id !== memberId));
    setChores(chores.filter((c) => c.assignedTo !== memberId));
  };

  const handleAddChore = (chore: Chore) => {
    setChores([...chores, chore]);
  };

  const handleRemoveChore = (choreId: string) => {
    setChores(chores.filter((c) => c.id !== choreId));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Office Chore Manager</h1>
          <p className="text-gray-600 mt-2">Organize and assign tasks to your team</p>
        </div>

        {/* Selected Chore Detail */}
        {selectedChore && (
          <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedChore.title}</h2>
                {selectedChore.description && (
                  <p className="text-gray-600 mt-2">{selectedChore.description}</p>
                )}
                <div className="flex gap-4 mt-4 text-sm">
                  <span className="text-gray-600">
                    <strong>Assigned to:</strong> {selectedChore.assignedMember.name}
                  </span>
                  <span className="text-gray-600">
                    <strong>Due:</strong> {new Date(selectedChore.dueDate).toLocaleDateString()}
                  </span>
                  {selectedChore.recurring && (
                    <span className="text-gray-600">
                      <strong>Recurrence:</strong> {selectedChore.recurring.frequency}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSelectedChore(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar - spans 2 columns */}
          <div className="lg:col-span-2">
            <Calendar chores={getChoresWithMembers()} onChoreClick={setSelectedChore} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <TeamMemberManager
              members={teamMembers}
              onAdd={handleAddMember}
              onRemove={handleRemoveMember}
            />
          </div>
        </div>

        {/* Chores list */}
        <div className="mt-8">
          <ChoreManager
            chores={chores}
            teamMembers={teamMembers}
            onAdd={handleAddChore}
            onRemove={handleRemoveChore}
          />
        </div>
      </div>
    </main>
  );
}
