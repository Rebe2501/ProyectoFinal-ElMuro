import React, { Component } from 'react';
import { ref, push, serverTimestamp } from 'firebase/database';
import { db } from '../firebase';

class NuevaNota extends Component {
  constructor(props) {
    super(props);
    this.state = { contenido: '', color: 'amarillo', error: '' };
  }

  publicar = async (e) => {
    e.preventDefault();
    const contenido = this.state.contenido.trim();
    if (contenido === '') {
      this.setState({ error: 'Escribe algo antes de publicar.' });
      return;
    }

    const { usuario, perfil } = this.props;
    try {
      await push(ref(db, 'notas'), {
        contenido: contenido,
        uid: usuario.uid,
        usuario: perfil.usuario,
        autor: perfil.nombre + ' ' + perfil.apellido,
        color: this.state.color,
        creadoEn: serverTimestamp(),
      });
      this.setState({ contenido: '', error: '' });
    } catch (error) {
      this.setState({ error: 'No se pudo publicar la nota.' });
    }
  };

  render() {
    return (
      <form className="nueva-nota" onSubmit={this.publicar}>
        <textarea
          placeholder="Escribe tu nota..."
          maxLength={200}
          value={this.state.contenido}
          onChange={(e) => this.setState({ contenido: e.target.value })}
        />
        <div className="fila">
          <span>{this.state.contenido.length}/200</span>
          <select value={this.state.color} onChange={(e) => this.setState({ color: e.target.value })}>
            <option value="amarillo">Amarillo</option>
            <option value="rosa">Rosa</option>
            <option value="celeste">Celeste</option>
            <option value="menta">Verde</option>
          </select>
          <button type="submit">Publicar</button>
        </div>
        {this.state.error && <p className="error">{this.state.error}</p>}
      </form>
    );
  }
}

export default NuevaNota;
