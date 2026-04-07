import React from 'react';
import { NotebookPen } from 'lucide-react';

interface NoteProps {
  note: string;
  onNoteChange: (val: string) => void;
}

export default function NoteSection({ note, onNoteChange }: NoteProps) {
  return (
    <div className="p-6 flex-grow flex flex-col gap-4 bg-gray-900">
      <div className="flex items-center gap-2 text-blue-400">
        <NotebookPen className="w-5 h-5" />
        <h3 className="font-bold uppercase tracking-wider text-xs">Monthly Notes</h3>
      </div>
      <textarea
        className="w-full flex-grow bg-gray-800 border border-gray-700 rounded-lg p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none resize-none text-sm transition-all"
        placeholder="Jot down your memos for the month..."
        value={note}
        onChange={(e) => onNoteChange(e.target.value)}
      />
    </div>
  );
}