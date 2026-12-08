import React, { Component } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, get, set, serverTimestamp } from 'firebase/database';
import { auth, db } from '../firebase';

class Registro extends Component {
  constructor(props) {
    super(props);
    this.state = { nombre: '', apellido: '', usuario: '', clave: '', error: '' };
  }

  cambiar = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  registrar = async (e) => {
    e.preventDefault();
    const nombre = this.state.nombre.trim();
    const apellido = this.state.apellido.trim();
    const usuario = this.state.usuario.trim().toLowerCase();
    const clave = this.state.clave;

    if (nombre === '' || apellido === '' || usuario === '' || clave === '') {
      this.setState({ error: 'Llena todos los campos.' });
      return;
    }
    if (!/^[a-z0-9_]{3,20}$/.test(usuario)) {
      this.setState({ error: 'El usuario debe tener de 3 a 20 letras o números (sin espacios).' });
      return;
    }
    if (clave.length < 6) {
      this.setState({ error: 'La clave necesita mínimo 6 caracteres.' });
      return;
    }

    try {
      const existe = await get(ref(db, 'nombresUsuario/' + usuario));
      if (existe.exists()) {
        this.setState({ error: 'Ese usuario ya existe.' });
        return;
      }

      const cuenta = await createUserWithEmailAndPassword(auth, usuario + '@corcho.app', clave);
      const uid = cuenta.user.uid;
      await set(ref(db, 'nombresUsuario/' + usuario), uid);
      const perfil = { usuario: usuario, nombre: nombre, apellido: apellido };
      await set(ref(db, 'perfiles/' + uid), { ...perfil, registradoEn: serverTimestamp() });
      this.props.registrado(perfil);
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        this.setState({ error: 'Ese usuario ya existe.' });
      } else {
        this.setState({ error: 'No se pudo crear la cuenta. Intenta otra vez.' });
      }
    }
  };

  render() {
    return (
      <form className="formulario" onSubmit={this.registrar}>
        <h2>Registrarse</h2>
        <label>Nombre</label>
        <input name="nombre" value={this.state.nombre} onChange={this.cambiar} />
        <label>Apellido</label>
        <input name="apellido" value={this.state.apellido} onChange={this.cambiar} />
        <label>Usuario</label>
        <input name="usuario" value={this.state.usuario} onChange={this.cambiar} />
        <label>Clave</label>
        <input name="clave" type="password" value={this.state.clave} onChange={this.cambiar} />
        {this.state.error && <p className="error">{this.state.error}</p>}
        <button type="submit">Crear cuenta</button>
        <a href="#" onClick={(e) => { e.preventDefault(); this.props.volver(); }}>Volver</a>
      </form>
    );
  }
}

export default Registro;
