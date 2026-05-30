'use client';

import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Chore, TeamMember, RecurrencePattern } from '@/types';

interface ChoreManagerProps {
  chores: Chore[];
  teamMembers: TeamMember[];
  onAdd: (chore: Chore) => void;
  onRemove: (choreId: string) => void;
}

export default function ChoreManager({
  chores,
  teamMembers,
  onAdd,
  onRemove,
}: ChoreManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: teamMembers[0]?.id || '',
    dueDate: new Date().toISOString().split('T')[0],
    recurring: 'none' as 'none' | 'daily' | 'weekly' | 'biweekly' | 'monthly',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.assignedTo) {
      const recurringPattern: RecurrencePattern | undefined =
        formData.recurring !== 'none'
          ? { frequency: formData.recurring as 'daily' | 'weekly' | 'biweekly' | 'monthly' }
          : undefined;

      onAdd({
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        assignedTo: formData.assignedTo,
        dueDate: new Date(formData.dueDate),
        completed: false,
        recurring: recurringPattern,
        createdAt: new Date(),
      });

      setFormData({
        title: '',
        description: '',
        assignedTo: teamMembers[0]?.id || '',
        dueDate: new Date().toISOString().split('T')[0],
        recurring: 'none',
      });
      setShowForm(false);
    }
  };

  const getAssignedMemberName = (memberId: string) => {
    return teamMembers.find((m) => m.id === memberId)?.name || 'Unknown';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Chores</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
        >
          <Plus size={16} /> Add Chore
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 bg-gray-50 rounded-md space-y-3">
          <input
            type="text"
            placeholder="Chore title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            required
          />
          <textarea
            placeholder="Description (optional)"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm h-20 resize-none"
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Assign to</label>
              <select
                value={formData.assignedTo}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                {teamMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Due date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Recurrence</label>
            <select
              value={formData.recurring}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  recurring: e.target.value as 'none' | 'daily' | 'weekly' | 'biweekly' | 'monthly',
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="none">None</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
            >
              Add Chore
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex-1 px-3 py-2 bg-gray-300 text-gray-900 rounded-md hover:bg-gray-400 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {chores.length === 0 ? (
          <p className="text-sm text-gray-500">No chores yet</p>
        ) : (
          chores.map((chore) => (
            <div
              key={chore.id}
              className={`flex items-start justify-between p-3 rounded-md ${
                chore.completed ? 'bg-green-50' : 'bg-gray-50'
              }`}
            >
              <div className="flex-1">
                <p className={`text-sm font-medium ${chore.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                  {chore.title}
                </p>
                <div className="flex flex-wrap gap-2 mt-1">
                  <span
                    className="text-xs text-white px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: teamMembers.find((m) => m.id === chore.assignedTo)?.color,
                    }}
                  >
                    {getAssignedMemberName(chore.assignedTo)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(chore.dueDate).toLocaleDateString()}
                  </span>
                  {chore.recurring && (
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                      {chore.recurring.frequency}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => onRemove(chore.id)}
                className="p-1.5 hover:bg-red-100 text-red-600 rounded-md transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
