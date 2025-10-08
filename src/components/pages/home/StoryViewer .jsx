'use client';

import Stories from 'react-insta-stories';

const StoryViewer = ({ stories, onClose }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 9999,
      width: '100%',
      height: '100vh',
      opacity: 0.95,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: "black"
    }}>
      
      <Stories
        stories={stories}
        defaultInterval={5000}
        width={320}
        height={580}
        onAllStoriesEnd={onClose}
        storyStyles={{
          borderRadius: '10px',
          objectFit: 'cover'
        }}
        progressStyles={{
          backgroundColor: '#fff',
          opacity: 0.7
        }}
      />
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: 'transparent',
          border: 'none',
          fontSize: '30px',
          color: '#fff',
          cursor: 'pointer'
        }}
      >
        ×
      </button>
    </div>
  );
};

export default StoryViewer;
