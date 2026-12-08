import React, { Component } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = { usuario: '', clave: '', error: '' };
  }

  cambiar = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  entrar = async (e) => {
    e.preventDefault();
    const usuario = this.state.usuario.trim().toLowerCase();

    if (usuario === '' || this.state.clave === '') {
      this.setState({ error: 'Falta el usuario o la clave.' });
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, usuario + '@corcho.app', this.state.clave);
    } catch (error) {
      this.setState({ error: 'El usuario o la clave no son correctos.' });
    }
  };

  render() {
    return (
      <form className="formulario" onSubmit={this.entrar}>
        <h2>Iniciar sesión</h2>
        <label>Usuario</label>
        <input name="usuario" value={this.state.usuario} onChange={this.cambiar} />
        <label>Clave</label>
        <input name="clave" type="password" value={this.state.clave} onChange={this.cambiar} />
        {this.state.error && <p className="error">{this.state.error}</p>}
        <button type="submit">Entrar</button>
        <a href="#" onClick={(e) => { e.preventDefault(); this.props.volver(); }}>Volver</a>
      </form>
    );
  }
}

export default Login;
