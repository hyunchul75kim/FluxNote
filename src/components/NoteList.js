import React from 'react';
import './NoteList.css';

function NoteList({ notes, selectedNote, onSelectNote, onDeleteNote }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPreview = (content) => {
    if (!content) return '내용 없음';
    return content.length > 50 ? content.substring(0, 50) + '...' : content;
  };

  if (notes.length === 0) {
    return (
      <div className="note-list-empty">
        <p>노트가 없습니다</p>
        <p className="note-list-empty-hint">새 노트를 만들어보세요!</p>
      </div>
    );
  }

  return (
    <div className="note-list">
      {notes.map(note => (
        <div
          key={note.id}
          className={`note-item ${selectedNote?.id === note.id ? 'active' : ''}`}
          onClick={() => onSelectNote(note)}
        >
          <div className="note-item-header">
            <h3 className="note-item-title">
              {note.title || '제목 없음'}
            </h3>
            <button
              className="btn-delete"
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('이 노트를 삭제하시겠습니까?')) {
                  onDeleteNote(note.id);
                }
              }}
              aria-label="노트 삭제"
            >
              ×
            </button>
          </div>
          <p className="note-item-preview">{getPreview(note.content)}</p>
          <span className="note-item-date">{formatDate(note.updatedAt)}</span>
        </div>
      ))}
    </div>
  );
}

export default NoteList;



