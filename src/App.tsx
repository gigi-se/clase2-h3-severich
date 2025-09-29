import React from 'react';
import {Entity, Scene} from 'aframe-react';
import Sky360 from './components/Sky360';
import Login360 from './components/login';
import './App.css';

const App: React.FC = () => {
  return (
    <div>
      <Scene>
        <Sky360 />
        <Login360 />

        
        <Entity 
        primitive="a-camera" 
        position="0 1.6 0" />
        <Entity 
        primitive="a-cursor" />
      </Scene>
    </div>
  );
};

export default App;