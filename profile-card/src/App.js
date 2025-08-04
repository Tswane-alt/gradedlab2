import React from 'react'
import ProfileCard from './ProfileCard';
import './ProfileCard.css';

function App() {
  return (
    <div className="App">
      <header style={{ textAlign: 'center', padding: '20px', backgroundColor: '#282c34', color: 'white' }}>
        <h1>Our Team</h1>
        <p>Meet our talented team members</p>
      </header>
      
      <div className="profile-container">
        <ProfileCard
          name="Sarah Jameson"
          title="Frontend Developer"
          image= "https://blackdoctors.org/wp-content/uploads/2024/05/healthy-hair.png"
          bio="Passionate about creating beautiful user interfaces with React and modern web technologies. Loves coffee and creative problem-solving. Contact: sarah.jameson@gmail.com"
        />
        
        <ProfileCard
          name="Michael Chen"
          title="Full Stack Developer"
          image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
          bio="Experienced developer specializing in Node.js and React applications. Enjoys hiking and photography in his spare time. Contact: michael.chen@gmail.com"
        />
      </div>
    </div>
  );
}

export default App;