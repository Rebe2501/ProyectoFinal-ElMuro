import React, { Component } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';

class ListaNotas extends Component {
  constructor(props) {
    super(props);
    this.state = { notas: [], cargando: true };
  }

  componentDidMount() {
    this.quitarListener = onValue(ref(db, 'notas'), (datos) => {
      const notas = [];
      datos.forEach((hijo) => {
        notas.push({ id: hijo.key, ...hijo.val() });
      });
      notas.sort((a, b) => b.creadoEn - a.creadoEn);
      this.setState({ notas: notas, cargando: false });
    });
  }

  componentWillUnmount() {
    this.quitarListener();
  }

  render() {
    if (this.state.cargando) {
      return <p>Cargando notas...</p>;
    }
    if (this.state.notas.length === 0) {
      return <p>Todavía no hay notas.</p>;
    }

    return (
      <div className="notas">
        {this.state.notas.map((nota) => (
          <div key={nota.id} className={'nota ' + nota.color}>
            <p>{nota.contenido}</p>
            <small>
              Por {nota.autor} (@{nota.usuario})
              <br />
              {new Date(nota.creadoEn).toLocaleDateString()}
            </small>
          </div>
        ))}
      </div>
    );
  }
}

export default ListaNotas;
