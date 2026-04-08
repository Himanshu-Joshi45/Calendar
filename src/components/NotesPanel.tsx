import { useState } from 'react';
import { Plus, Trash2, CreditCard as Edit3, X, Save } from 'lucide-react';
import type { NoteEntry, DateSelection } from '../types/calendar';
import { formatDateKey, parseeDateKey } from '../utils/dateUtils';

interface NotesPanelProps {
  notes: NoteEntry[];
  selection: DateSelection;
  onAddNote: (content: string, startDate: Date, endDate: Date | null) => void;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export const NotesPanel = ({ notes, selection, onAddNote, onUpdateNote, onDeleteNote }: NotesPanelProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newNoteText, setNewNoteText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleAdd = () => {
    if (newNoteText.trim() && selection.startDate) {
      onAddNote(newNoteText.trim(), selection.startDate, selection.endDate);
      setNewNoteText('');
      setIsAdding(false);
    }
  };

  const handleUpdate = (id: string) => {
    if (editText.trim()) {
      onUpdateNote(id, editText.trim());
      setEditingId(null);
      setEditText('');
    }
  };

  const startEditing = (note: NoteEntry) => {
    setEditingId(note.id);
    setEditText(note.content);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText('');
  };

  const formatDateRange = (note: NoteEntry): string => {
    const start = parseeDateKey(note.dateRange.start);
    const end = parseeDateKey(note.dateRange.end);

    if (note.dateRange.start === note.dateRange.end) {
      return start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const sortedNotes = [...notes].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Notes</h2>
        {selection.startDate && !isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Note
          </button>
        )}
      </div>

      {!selection.startDate && (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-center px-4">
          <p>Select a date or date range to add notes</p>
        </div>
      )}

      {selection.startDate && isAdding && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-xs font-semibold text-blue-600 mb-2">
            {selection.endDate
              ? `${formatDateKey(selection.startDate)} to ${formatDateKey(selection.endDate)}`
              : formatDateKey(selection.startDate)}
          </div>
          <textarea
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            placeholder="Write your note here..."
            className="w-full p-2 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            rows={3}
            autoFocus
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleAdd}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setNewNoteText('');
              }}
              className="flex items-center gap-1 px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-sm"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-3">
        {sortedNotes.map(note => (
          <div
            key={note.id}
            className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-semibold text-gray-500">
                {formatDateRange(note)}
              </span>
              {editingId !== note.id && (
                <div className="flex gap-1">
                  <button
                    onClick={() => startEditing(note)}
                    className="p-1 hover:bg-gray-200 rounded transition-colors"
                    aria-label="Edit note"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="p-1 hover:bg-red-100 rounded transition-colors"
                    aria-label="Delete note"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-600" />
                  </button>
                </div>
              )}
            </div>

            {editingId === note.id ? (
              <div>
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  rows={3}
                  autoFocus
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleUpdate(note.id)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="flex items-center gap-1 px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-sm"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                {note.content}
              </p>
            )}
          </div>
        ))}

        {sortedNotes.length === 0 && selection.startDate && !isAdding && (
          <div className="text-center text-gray-400 py-8">
            <p className="text-sm">No notes yet. Click "Add Note" to create one.</p>
          </div>
        )}
      </div>
    </div>
  );
};
