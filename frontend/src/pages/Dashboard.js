import React, { useState, useEffect } from 'react';
import api from '../services/api';
import NoteForm from '../components/NoteForm';
import NoteCard from '../components/NoteCard';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });

  useEffect(() => {
    loadNotes();
  }, [pagination.page, search]);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const response = await api.get('/notes', {
        params: {
          page: pagination.page,
          limit: pagination.limit,
          search: search || undefined
        }
      });
      setNotes(response.data.data.notes);
      setPagination(response.data.data.pagination);
    } catch (error) {
      console.error('Load notes error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingNote(null);
    setShowForm(true);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await api.delete(`/notes/${id}`);
        loadNotes();
      } catch (error) {
        console.error('Delete note error:', error);
        alert('Failed to delete note');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingNote(null);
    loadNotes();
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPagination({ ...pagination, page: 1 });
  };

  const handlePageChange = (newPage) => {
    setPagination({ ...pagination, page: newPage });
  };

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-md-8">
          <h2>My Notes</h2>
        </div>
        <div className="col-md-4 text-end">
          <button className="btn btn-primary" onClick={handleCreate}>
            + Create Note
          </button>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search notes..."
            value={search}
            onChange={handleSearch}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : notes.length === 0 ? (
        <div className="alert alert-info">
          No notes found. Create your first note!
        </div>
      ) : (
        <>
          <div className="row">
            {notes.map((note) => (
              <div key={note._id} className="col-md-6 col-lg-4 mb-3">
                <NoteCard
                  note={note}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>

          {pagination.pages > 1 && (
            <nav>
              <ul className="pagination justify-content-center">
                <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                  >
                    Previous
                  </button>
                </li>
                {[...Array(pagination.pages)].map((_, i) => (
                  <li
                    key={i + 1}
                    className={`page-item ${pagination.page === i + 1 ? 'active' : ''}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${pagination.page === pagination.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}

      {showForm && (
        <NoteForm
          note={editingNote}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
};

export default Dashboard;

