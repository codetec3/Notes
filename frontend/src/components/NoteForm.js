import React, { useState, useEffect } from 'react';
import api from '../services/api';

const NoteForm = ({ note, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: [],
    isPinned: false
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (note) {
      setFormData({
        title: note.title || '',
        content: note.content || '',
        tags: note.tags || [],
        isPinned: note.isPinned || false
      });
    }
  }, [note]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setErrors({ ...errors, [name]: '' });
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (formData.tags.length < 10 && !formData.tags.includes(tagInput.trim())) {
        setFormData({
          ...formData,
          tags: [...formData.tags, tagInput.trim()]
        });
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title cannot exceed 200 characters';
    }
    
    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.length > 5000) {
      newErrors.content = 'Content cannot exceed 5000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    setLoading(true);
    try {
      if (note) {
        await api.put(`/notes/${note._id}`, formData);
      } else {
        await api.post('/notes', formData);
      }
      onClose();
    } catch (error) {
      if (error.response?.data?.errors) {
        const serverErrors = {};
        error.response.data.errors.forEach(err => {
          serverErrors[err.param] = err.msg;
        });
        setErrors({ ...errors, ...serverErrors });
      } else {
        setErrors({ submit: error.response?.data?.message || 'Operation failed' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{note ? 'Edit Note' : 'Create Note'}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {errors.submit && (
                <div className="alert alert-danger" role="alert">
                  {errors.submit}
                </div>
              )}
              
              <div className="mb-3">
                <label htmlFor="title" className="form-label">Title</label>
                <input
                  type="text"
                  className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  maxLength="200"
                />
                <small className="form-text text-muted">
                  {formData.title.length}/200 characters
                </small>
                {errors.title && (
                  <div className="invalid-feedback">{errors.title}</div>
                )}
              </div>
              
              <div className="mb-3">
                <label htmlFor="content" className="form-label">Content</label>
                <textarea
                  className={`form-control ${errors.content ? 'is-invalid' : ''}`}
                  id="content"
                  name="content"
                  rows="8"
                  value={formData.content}
                  onChange={handleChange}
                  required
                  maxLength="5000"
                />
                <small className="form-text text-muted">
                  {formData.content.length}/5000 characters
                </small>
                {errors.content && (
                  <div className="invalid-feedback">{errors.content}</div>
                )}
              </div>
              
              <div className="mb-3">
                <label htmlFor="tags" className="form-label">Tags</label>
                <input
                  type="text"
                  className="form-control"
                  id="tags"
                  placeholder="Press Enter to add a tag"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={handleAddTag}
                  maxLength="30"
                />
                <small className="form-text text-muted">
                  Press Enter to add tags (max 10 tags)
                </small>
                {formData.tags.length > 0 && (
                  <div className="mt-2">
                    {formData.tags.map((tag, index) => (
                      <span key={index} className="badge bg-secondary me-2 mb-2">
                        {tag}
                        <button
                          type="button"
                          className="btn-close btn-close-white ms-2"
                          onClick={() => handleRemoveTag(tag)}
                          aria-label="Remove tag"
                          style={{ fontSize: '0.7rem' }}
                        ></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="isPinned"
                  name="isPinned"
                  checked={formData.isPinned}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="isPinned">
                  Pin this note
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : note ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NoteForm;


