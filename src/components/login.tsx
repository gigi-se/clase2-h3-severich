import {Entity} from 'aframe-react';
import React, {useState} from 'react';

const Login360 = () => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  return (
    <>
      {}
      <Entity
        primitive="a-plane"
        position="-1 2 -3"
        width="1.5"
        height="0.4"
        color="#b3b9e1ff"
        text={{value: `Usuario`, color: "#222", align: "center"}}
        events={{
          click: () => {
            const input = prompt("Usuario:");
            if (input !== null) setUser(input);
          }
        }}
      />
      {}
      <Entity
        primitive="a-plane"
        position="1 2 -3"
        width="1.5"
        height="0.4"
        color="#b3b9e1ff"
        text={{value: `Contraseña: ${pass ? '••••••' : ''}`, color: "#222", align: "center"}}
        events={{
          click: () => {
            const input = prompt("Contraseña:");
            if (input !== null) setPass(input);
          }
        }}
      />
      {/* botone */}
      <Entity
        primitive="a-plane"
        position="0 1.2 -3"
        width="1"
        height="0.4"
        color="#4CAF50"
        text={{value: "Ingresar", color: "#FFF", align: "center"}}
        events={{
          click: () => {
            alert(`Usuario: ${user}\nContraseña: ${pass}`);
          }
        }}
      />
    </>
  );
};

export default Login360;