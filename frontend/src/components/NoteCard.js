import React from 'react';

const NoteCard = ({ note, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <div className={`card note-card h-100 ${note.isPinned ? 'pinned-note' : ''}`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title">{note.title}</h5>
          {note.isPinned && (
            <span className="badge bg-warning text-dark">Pinned</span>
          )}
        </div>
        <p className="card-text text-muted">{truncateContent(note.content)}</p>
        
        {note.tags && note.tags.length > 0 && (
          <div className="mb-2">
            {note.tags.map((tag, index) => (
              <span key={index} className="badge bg-info text-dark me-1">
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <small className="text-muted d-block mb-3">
          {formatDate(note.updatedAt || note.createdAt)}
        </small>
        
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(note)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(note._id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;


