// Pantalla 8 (admin): Panel de líneas. Cambia el estado de una línea,
// escribe el motivo y publica el aviso que ven los pasajeros.

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Etiqueta from '../../componentes/Etiqueta';
import Segmentado from '../../componentes/Segmentado';
import Campo from '../../componentes/Campo';
import Boton from '../../componentes/Boton';
import Caja from '../../componentes/Caja';
import AccionesAdmin from '../../componentes/AccionesAdmin';
import { TarjetaLinea, IconoLinea } from '../pasajero/LineasPantalla';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { ESTADOS_LINEA } from '../../utils/estados';
import { mensaje } from '../../utils/avisos';

const MOTIVO_NORMAL = 'Servicio normal en todas las estaciones. Tren cada 10 minutos.';

export default function PanelLineasPantalla() {
  const { datos, actualizarLinea } = useApp();
  const { c } = useTema();

  const [lineaId, setLineaId] = useState(
    (datos.lineas.find((l) => l.estado !== 'normal') ?? datos.lineas[0]).id
  );
  const linea = datos.lineas.find((l) => l.id === lineaId);
  const [estado, setEstado] = useState(linea.estado);
  const [motivo, setMotivo] = useState(linea.motivo);

  function elegirLinea(l) {
    setLineaId(l.id);
    setEstado(l.estado);
    setMotivo(l.motivo);
  }

  function elegirEstado(nuevo) {
    setEstado(nuevo);
    if (nuevo === 'normal') setMotivo(MOTIVO_NORMAL);
    else if (motivo === MOTIVO_NORMAL) setMotivo('');
  }

  function publicar() {
    if (!motivo.trim()) return mensaje('Falta el motivo', 'Explica a los pasajeros qué está pasando.');
    actualizarLinea(lineaId, estado, motivo);
    mensaje('Aviso publicado', `Los pasajeros ya ven el nuevo estado de ${linea.nombre}.`);
  }

  return (
    <Pantalla>
      <Encabezado
        titulo="Panel de líneas"
        subtitulo="Cambia el estado y avisa a los pasajeros"
        derecha={<AccionesAdmin />}
      />

      <Text style={[estilos.seccion, { color: c.texto }]}>Estado actual</Text>
      {datos.lineas.map((l) => {
        const e = ESTADOS_LINEA[l.estado];
        const activa = l.id === lineaId;
        return (
          <Pressable
            key={l.id}
            onPress={() => elegirLinea(l)}
            style={[estilos.fila, { backgroundColor: c.tarjeta, borderColor: activa ? c.verde : c.borde }]}
          >
            <IconoLinea linea={l} tamano={26} />
            <Text style={[estilos.nombre, { color: c.texto }]}>{l.nombre}</Text>
            <Etiqueta texto={e.admin} tipo={e.tipo} />
          </Pressable>
        );
      })}

      <Caja titulo={`Editar: ${linea.nombre}`}>
        <Text style={{ color: c.texto, fontWeight: '600' }}>Nuevo estado</Text>
        <Segmentado
          pastillas
          opciones={[
            { valor: 'normal', texto: 'Normal' },
            { valor: 'demoras', texto: 'Con demoras', color: c.rojoClaro, colorTexto: c.rojoTexto },
            { valor: 'detenida', texto: 'Detenida', color: c.rojo, colorTexto: '#FFFFFF' },
          ]}
          valor={estado}
          onCambiar={elegirEstado}
        />
        <Campo
          etiqueta="Motivo"
          multilinea
          placeholder="Ej.: Mantenimiento de vías. Demora hasta 10 minutos."
          value={motivo}
          onChangeText={setMotivo}
          autoCapitalize="sentences"
        />
        <Text style={{ color: c.textoSuave, fontSize: 13 }}>Así lo verán los pasajeros</Text>
        <TarjetaLinea linea={{ ...linea, estado, motivo: motivo || '…' }} />
        <Boton titulo="Publicar aviso" icono="megaphone-outline" onPress={publicar} />
      </Caja>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  seccion: { fontSize: 16, fontWeight: '700' },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1.5 },
  nombre: { flex: 1, fontSize: 16, fontWeight: '600' },
});
