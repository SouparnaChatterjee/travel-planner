import React, { useState, useEffect } from 'react';

const ShareModal = ({ isOpen, onClose, itinerary, onSave }) => {
  const [shareLink, setShareLink] = useState('');
  const [permissions, setPermissions] = useState('view'); // 'view' or 'edit'
  const [emailList, setEmailList] = useState('');
  const [message, setMessage] = useState('');
  const [collaborators, setCollaborators] = useState([]);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (itinerary && isOpen) {
      generateShareLink();
      loadCollaborators();
      loadComments();
    }
  }, [itinerary, isOpen]);

  const generateShareLink = () => {
    // Generate a unique link for the itinerary
    const baseUrl = window.location.origin;
    const uniqueId = itinerary.id || Date.now();
    const link = ${baseUrl}/shared-itinerary/?token=;
    setShareLink(link);
  };

  const loadCollaborators = () => {
    // Simulate loading collaborators from localStorage or API
    const saved = localStorage.getItem(collaborators-);
    if (saved) {
      setCollaborators(JSON.parse(saved));
    }
  };

  const loadComments = () => {
    // Simulate loading comments from localStorage or API
    const saved = localStorage.getItem(comments-);
    if (saved) {
      setComments(JSON.parse(saved));
    }
  };

  const saveCollaborators = (newCollaborators) => {
    localStorage.setItem(collaborators-, JSON.stringify(newCollaborators));
    setCollaborators(newCollaborators);
  };

  const saveComments = (newComments) => {
    localStorage.setItem(comments-, JSON.stringify(newComments));
    setComments(newComments);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const shareViaEmail = () => {
    const subject = Shared Travel Itinerary: ;
    const body = Hi! I'd like to share my travel itinerary with you.



Itinerary: 
Dates:  - 

View the itinerary here: 

You can  this itinerary and add your own suggestions!

Happy travels!;

    const emailUrls = emailList.split(',').map(email => 
      mailto:?subject=&body=
    );
    
    emailUrls.forEach(url => window.open(url));
  };

  const shareToSocial = (platform) => {
    const text = Check out my travel itinerary for ! ;
    const encodedText = encodeURIComponent(text);
    
    const urls = {
      facebook: https://www.facebook.com/sharer/sharer.php?u=,
      twitter: https://twitter.com/intent/tweet?text=,
      linkedin: https://www.linkedin.com/sharing/share-offsite/?url=,
      whatsapp: https://wa.me/?text=
    };
    
    window.open(urls[platform], '_blank', 'width=600,height=400');
  };

  const addCollaborator = () => {
    if (emailList.trim()) {
      const emails = emailList.split(',').map(email => email.trim()).filter(email => email);
      const newCollaborators = emails.map(email => ({
        email,
        permission: permissions,
        addedAt: new Date().toISOString(),
        status: 'pending'
      }));
      
      const updatedCollaborators = [...collaborators, ...newCollaborators];
      saveCollaborators(updatedCollaborators);
      setEmailList('');
    }
  };

  const removeCollaborator = (email) => {
    const updated = collaborators.filter(c => c.email !== email);
    saveCollaborators(updated);
  };

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        text: newComment,
        author: 'You', // In real app, get from user context
        timestamp: new Date().toISOString(),
        type: 'suggestion'
      };
      
      const updatedComments = [comment, ...comments];
      saveComments(updatedComments);
      setNewComment('');
    }
  };

  const deleteComment = (commentId) => {
    const updated = comments.filter(c => c.id !== commentId);
    saveComments(updated);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, color: '#1f2937', fontSize: '1.5rem' }}>
            🤝 Share Itinerary
          </h2>
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#6b7280',
              padding: '4px'
            }}
          >
            ✕
          </button>
        </div>

        {/* Itinerary Info */}
        <div style={{
          backgroundColor: '#f9fafb',
          padding: '16px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#374151' }}>
            📍 {itinerary.destination}
          </h3>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
            {itinerary.startDate} - {itinerary.endDate} • {itinerary.activities?.length || 0} activities
          </p>
        </div>

        {/* Share Link */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            🔗 Share Link
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={shareLink}
              readOnly
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '0.9rem',
                backgroundColor: '#f9fafb'
              }}
            />
            <button
              onClick={copyToClipboard}
              style={{
                padding: '10px 16px',
                backgroundColor: linkCopied ? '#10b981' : '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                whiteSpace: 'nowrap'
              }}
            >
              {linkCopied ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
        </div>

        {/* Permissions */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            🔐 Permissions
          </label>
          <div style={{ display: 'flex', gap: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="radio"
                value="view"
                checked={permissions === 'view'}
                onChange={(e) => setPermissions(e.target.value)}
              />
              <span style={{ fontSize: '0.9rem' }}>👁️ View Only</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="radio"
                value="edit"
                checked={permissions === 'edit'}
                onChange={(e) => setPermissions(e.target.value)}
              />
              <span style={{ fontSize: '0.9rem' }}>✏️ Can Edit</span>
            </label>
          </div>
        </div>

        {/* Email Sharing */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            📧 Invite by Email
          </label>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <input
              type="text"
              placeholder="Enter email addresses (comma separated)"
              value={emailList}
              onChange={(e) => setEmailList(e.target.value)}
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '0.9rem'
              }}
            />
            <button
              onClick={addCollaborator}
              style={{
                padding: '10px 16px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Add
            </button>
          </div>
          
          <textarea
            placeholder="Add a personal message (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '0.9rem',
              resize: 'vertical',
              marginBottom: '12px'
            }}
          />
          
          <button
            onClick={shareViaEmail}
            disabled={!emailList.trim()}
            style={{
              padding: '10px 16px',
              backgroundColor: emailList.trim() ? '#3b82f6' : '#9ca3af',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: emailList.trim() ? 'pointer' : 'not-allowed',
              fontSize: '0.9rem'
            }}
          >
            📧 Send Email
          </button>
        </div>

        {/* Social Media Sharing */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '12px', fontWeight: '500', color: '#374151' }}>
            🌐 Share on Social Media
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => shareToSocial('facebook')}
              style={{
                padding: '8px 12px',
                backgroundColor: '#1877f2',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              📘 Facebook
            </button>
            <button
              onClick={() => shareToSocial('twitter')}
              style={{
                padding: '8px 12px',
                backgroundColor: '#1da1f2',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              🐦 Twitter
            </button>
            <button
              onClick={() => shareToSocial('linkedin')}
              style={{
                padding: '8px 12px',
                backgroundColor: '#0077b5',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              💼 LinkedIn
            </button>
            <button
              onClick={() => shareToSocial('whatsapp')}
              style={{
                padding: '8px 12px',
                backgroundColor: '#25d366',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              💬 WhatsApp
            </button>
          </div>
        </div>

        {/* Current Collaborators */}
        {collaborators.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ margin: '0 0 12px 0', color: '#374151' }}>👥 Collaborators</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {collaborators.map((collaborator, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 12px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '6px',
                  fontSize: '0.9rem'
                }}>
                  <div>
                    <span style={{ fontWeight: '500' }}>{collaborator.email}</span>
                    <span style={{ 
                      marginLeft: '8px', 
                      padding: '2px 6px', 
                      backgroundColor: collaborator.permission === 'edit' ? '#fbbf24' : '#3b82f6',
                      color: 'white',
                      borderRadius: '4px',
                      fontSize: '0.7rem'
                    }}>
                      {collaborator.permission === 'edit' ? '✏️ Edit' : '👁️ View'}
                    </span>
                  </div>
                  <button
                    onClick={() => removeCollaborator(collaborator.email)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ef4444',
                      cursor: 'pointer',
                      fontSize: '0.8rem'
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Comments/Suggestions */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ margin: '0 0 12px 0', color: '#374151' }}>💬 Comments & Suggestions</h4>
          
          {/* Add Comment */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <input
              type="text"
              placeholder="Add a comment or suggestion..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addComment()}
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '0.9rem'
              }}
            />
            <button
              onClick={addComment}
              disabled={!newComment.trim()}
              style={{
                padding: '10px 16px',
                backgroundColor: newComment.trim() ? '#10b981' : '#9ca3af',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: newComment.trim() ? 'pointer' : 'not-allowed',
                fontSize: '0.9rem'
              }}
            >
              Add
            </button>
          </div>

          {/* Comments List */}
          <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
            {comments.length === 0 ? (
              <p style={{ color: '#6b7280', fontSize: '0.9rem', textAlign: 'center', padding: '20px' }}>
                No comments yet. Be the first to add a suggestion!
              </p>
            ) : (
              comments.map(comment => (
                <div key={comment.id} style={{
                  padding: '12px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '6px',
                  marginBottom: '8px',
                  borderLeft: '3px solid #3b82f6'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '500', fontSize: '0.8rem', color: '#374151' }}>
                      {comment.author}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.7rem', color: '#6b7280' }}>
                        {new Date(comment.timestamp).toLocaleDateString()}
                      </span>
                      <button
                        onClick={() => deleteComment(comment.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ef4444',
                          cursor: 'pointer',
                          fontSize: '0.7rem'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#374151' }}>
                    {comment.text}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            Close
          </button>
          <button
            onClick={() => {
              // Save any changes and close
              if (onSave) {
                onSave({
                  collaborators,
                  comments,
                  shareLink,
                  permissions
                });
              }
              onClose();
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
