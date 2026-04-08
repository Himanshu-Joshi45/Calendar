import { useState, useEffect, useCallback } from 'react';
import type { NoteEntry } from '../types/calendar';
import { formatDateKey } from '../utils/dateUtils';

const STORAGE_KEY = 'calendar_notes_v1';

export const useNotes = () => {
  const [notes, setNotes] = useState<NoteEntry[]>([]);

  useEffect(() => {
    const storedNotes = localStorage.getItem(STORAGE_KEY);
    if (storedNotes) {
      try {a
        setNotes(JSON.parse(storedNotes));
      } catch {
        setNotes([]);
      }
    }
  }, []);

  const saveNotes = useCallback((updatedNotes: NoteEntry[]) => {
    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
  }, []);

  const addNote = useCallback((content: string, startDate: Date, endDate: Date | null) => {
    const newNote: NoteEntry = {
      id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      content,
      dateRange: {
        start: formatDateKey(startDate),
        end: formatDateKey(endDate || startDate)
      },
      timestamp: Date.now()
    };
    saveNotes([...notes, newNote]);
  }, [notes, saveNotes]);

  const updateNote = useCallback((id: string, content: string) => {
    const updatedNotes = notes.map(note =>
      note.id === id ? { ...note, content, timestamp: Date.now() } : note
    );
    saveNotes(updatedNotes);
  }, [notes, saveNotes]);

  const deleteNote = useCallback((id: string) => {
    saveNotes(notes.filter(note => note.id !== id));
  }, [notes, saveNotes]);

  const getNotesForDate = useCallback((date: Date): NoteEntry[] => {
    const dateKey = formatDateKey(date);
    return notes.filter(note => {
      return dateKey >= note.dateRange.start && dateKey <= note.dateRange.end;
    });
  }, [notes]);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getNotesForDate
  };
};
