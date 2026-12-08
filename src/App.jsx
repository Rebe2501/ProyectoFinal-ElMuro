import React, { Component } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, get } from 'firebase/database';
import { auth, db } from './firebase';
import Login from './components/Login';
import Registro from './components/Registro';
import NuevaNota from './components/NuevaNota';
import ListaNotas from './components/ListaNotas';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { usuario: null, perfil: null, vista: 'muro' };
  }

  componentDidMount() {
    this.quitarListener = onAuthStateChanged(auth, async (usuario) => {
      this.setState({ usuario: usuario, perfil: null, vista: 'muro' });
      if (usuario) {
        const datos = await get(ref(db, 'perfiles/' + usuario.uid));
        if (datos.exists()) {
          this.setState({ perfil: datos.val() });
        }
      }
    });
  }

  componentWillUnmount() {
    this.quitarListener();
  }

  cambiarVista = (vista) => {
    this.setState({ vista: vista });
  };

  render() {
    const { usuario, perfil, vista } = this.state;

    return (
      <div>
        <header className="barra">
          <h1>El Muro</h1>
          {usuario ? (
            <div>
              <span>Hola, {perfil ? perfil.nombre : '...'}</span>
              <button onClick={() => signOut(auth)}>Cerrar sesión</button>
            </div>
          ) : (
            <div>
              <button onClick={() => this.cambiarVista('login')}>Iniciar sesión</button>
              <button onClick={() => this.cambiarVista('registro')}>Registrarse</button>
            </div>
          )}
        </header>

        <main className="contenedor">
          {vista === 'login' && <Login volver={() => this.cambiarVista('muro')} />}
          {vista === 'registro' && (
            <Registro
              volver={() => this.cambiarVista('muro')}
              registrado={(perfil) => this.setState({ perfil: perfil })}
            />
          )}
          {vista === 'muro' && (
            <div>
              {usuario && perfil ? (
                <NuevaNota usuario={usuario} perfil={perfil} />
              ) : (
                !usuario && <p className="aviso">Inicia sesión para publicar una nota.</p>
              )}
              <ListaNotas />
            </div>
          )}
        </main>
      </div>
    );
  }
}

export default App;
