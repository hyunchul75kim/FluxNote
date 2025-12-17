import React, { useState, useEffect } from 'react';
import './NoteEditor.css';

function NoteEditor({ note, onUpdateNote }) {
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');

  useEffect(() => {
    setTitle(note.title || '');
    setContent(note.content || '');
  }, [note.id]);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    onUpdateNote({ ...note, title: newTitle });
  };

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    onUpdateNote({ ...note, content: newContent });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="note-editor">
      <div className="note-editor-header">
        <div className="note-editor-meta">
          <span className="note-editor-date">
            생성: {formatDate(note.createdAt)}
          </span>
          {note.updatedAt !== note.createdAt && (
            <span className="note-editor-date">
              수정: {formatDate(note.updatedAt)}
            </span>
          )}
        </div>
      </div>
      <div className="note-editor-content">
        <input
          type="text"
          className="note-editor-title-input"
          placeholder="제목을 입력하세요..."
          value={title}
          onChange={handleTitleChange}
        />
        <textarea
          className="note-editor-content-textarea"
          placeholder="내용을 입력하세요..."
          value={content}
          onChange={handleContentChange}
        />
      </div>
    </div>
  );
}

export default NoteEditor;



