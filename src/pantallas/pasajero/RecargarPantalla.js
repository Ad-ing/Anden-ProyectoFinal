// Pantalla 3: Recargar. Montos sugeridos (5, 10 o 20 viajes) o monto libre,
// método de pago (simulado), resumen y botón de pagar.

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Campo from '../../componentes/Campo';
import Boton from '../../componentes/Boton';
import Caja, { FilaDato } from '../../componentes/Caja';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { PRECIO_VIAJE } from '../../datos/datosIniciales';
import { dinero, fechaCorta, fechaISO } from '../../utils/formato';
import { mensaje } from '../../utils/avisos';

const PAQUETES = [5, 10, 20]; // viajes
const MINIMO = PRECIO_VIAJE;
const MAXIMO = 5000;

export default function RecargarPantalla({ navigation }) {
  const { usuario, tarjeta, recargar, agregarMetodoPago } = useApp();
  const { c } = useTema();

  const [paquete, setPaquete] = useState(5); // viajes elegidos (o null si escribe otro monto)
  const [otroMonto, setOtroMonto] = useState('');
  const [metodoId, setMetodoId] = useState(usuario.metodosPago[0]?.id ?? null);
  const [agregando, setAgregando] = useState(usuario.metodosPago.length === 0);
  const [nuevaTarjeta, setNuevaTarjeta] = useState({ numero: '', tipo: 'Tarjeta de crédito' });
  const [pagando, setPagando] = useState(false);

  const monto = paquete ? paquete * PRECIO_VIAJE : Number(otroMonto) || 0;
  const viajes = Math.floor(monto / PRECIO_VIAJE);
  const metodo = usuario.metodosPago.find((m) => m.id === metodoId);
  const montoValido = monto >= MINIMO && monto <= MAXIMO;

  function guardarTarjeta() {
    const numero = nuevaTarjeta.numero.replace(/\D/g, '');
    if (numero.length < 15 || numero.length > 16) {
      return mensaje('Número no válido', 'Escribe los 15 o 16 dígitos de la tarjeta.');
    }
    // Por seguridad solo se guardan los últimos 4 dígitos (y es un pago simulado)
    const m = agregarMetodoPago(numero.slice(-4), nuevaTarjeta.tipo);
    setMetodoId(m.id);
    setAgregando(false);
    setNuevaTarjeta({ numero: '', tipo: 'Tarjeta de crédito' });
  }

  function pagar() {
    if (!montoValido) return mensaje('Monto no válido', `La recarga debe ser entre ${dinero(MINIMO)} y ${dinero(MAXIMO)}.`);
    if (!metodo) return mensaje('Falta el método de pago', 'Agrega o elige una tarjeta para pagar.');
    setPagando(true);
    // Simula que el banco tarda un momento en responder
    setTimeout(() => {
      const resultado = recargar(monto, metodo);
      setPagando(false);
      if (!resultado.ok) return mensaje('No se pudo recargar', resultado.error);
      navigation.replace('Comprobante', { comprobante: resultado.comprobante });
    }, 1200);
  }

  return (
    <Pantalla>
      <Encabezado
        titulo="Recargar"
        subtitulo={`Saldo actual: ${dinero(tarjeta.saldo)} - ${Math.floor(tarjeta.saldo / PRECIO_VIAJE)} viajes`}
        alVolver={() => navigation.goBack()}
      />

      <Text style={[estilos.seccion, { color: c.texto }]}>Elige cuántos viajes quieres</Text>
      <View style={estilos.paquetes}>
        {PAQUETES.map((v) => {
          const activo = paquete === v;
          return (
            <Pressable
              key={v}
              onPress={() => { setPaquete(v); setOtroMonto(''); }}
              style={[
                estilos.paquete,
                { backgroundColor: activo ? c.verde : c.tarjeta, borderColor: activo ? c.verde : c.borde },
              ]}
            >
              <Text style={[estilos.paqueteNum, { color: activo ? c.textoSobreVerde : c.texto }]}>{v}</Text>
              <Text style={{ color: activo ? c.textoSobreVerde : c.texto, fontWeight: '600' }}>Viajes</Text>
              <Text style={{ color: activo ? c.textoSobreVerde : c.textoSuave, fontSize: 13 }}>
                {dinero(v * PRECIO_VIAJE)}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Campo
        etiqueta="O ingresa otro monto"
        placeholder="RD$ 0.00"
        keyboardType="number-pad"
        value={otroMonto}
        onChangeText={(t) => {
          setOtroMonto(t.replace(/\D/g, ''));
          setPaquete(null);
        }}
      />
      {!paquete && otroMonto !== '' && !montoValido && (
        <Text style={{ color: c.rojo, marginTop: -8 }}>
          Mínimo {dinero(MINIMO)} y máximo {dinero(MAXIMO)}.
        </Text>
      )}

      <Text style={[estilos.seccion, { color: c.texto }]}>Método de pago</Text>
      {usuario.metodosPago.map((m) => {
        const activo = m.id === metodoId;
        return (
          <Pressable
            key={m.id}
            onPress={() => setMetodoId(m.id)}
            style={[estilos.metodo, { backgroundColor: c.tarjeta, borderColor: activo ? c.verde : c.borde }]}
          >
            <Ionicons name="card-outline" size={26} color={c.texto} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.texto, fontWeight: '600' }}>{m.tipo}</Text>
              <Text style={{ color: c.textoSuave }}>****{m.ultimos}</Text>
            </View>
            <Ionicons
              name={activo ? 'checkmark-circle' : 'ellipse-outline'}
              size={26}
              color={activo ? c.verde : c.textoSuave}
            />
          </Pressable>
        );
      })}

      {agregando ? (
        <Caja titulo="Nueva tarjeta (simulada)">
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {['Tarjeta de crédito', 'Tarjeta de débito'].map((tipo) => (
              <Pressable
                key={tipo}
                onPress={() => setNuevaTarjeta({ ...nuevaTarjeta, tipo })}
                style={[
                  estilos.tipo,
                  { borderColor: nuevaTarjeta.tipo === tipo ? c.verde : c.borde },
                ]}
              >
                <Text style={{ color: c.texto, fontSize: 13 }}>{tipo.replace('Tarjeta de ', '')}</Text>
              </Pressable>
            ))}
          </View>
          <Campo
            placeholder="Número de la tarjeta"
            keyboardType="number-pad"
            maxLength={19}
            value={nuevaTarjeta.numero}
            onChangeText={(t) => setNuevaTarjeta({ ...nuevaTarjeta, numero: t })}
          />
          <Boton titulo="Guardar tarjeta" onPress={guardarTarjeta} />
          {usuario.metodosPago.length > 0 && (
            <Boton titulo="Cancelar" variante="contorno" onPress={() => setAgregando(false)} />
          )}
        </Caja>
      ) : (
        <Boton
          titulo="Agregar tarjeta de crédito o débito"
          icono="add"
          variante="contornoVerde"
          onPress={() => setAgregando(true)}
        />
      )}

      <Caja>
        <FilaDato etiqueta="Fecha" valor={fechaCorta(fechaISO())} />
        <FilaDato etiqueta="Viajes" valor={String(viajes)} />
        <FilaDato etiqueta="Pasaje sencillo" valor={dinero(PRECIO_VIAJE)} />
        <FilaDato etiqueta="Método de pago" valor={metodo ? `${metodo.tipo.replace('Tarjeta de ', '')} ****${metodo.ultimos}` : '—'} />
        <FilaDato etiqueta="Total a pagar" valor={dinero(monto)} fuerte colorValor={c.verde} />
      </Caja>

      <Boton
        titulo={`Pagar ${dinero(monto)}`}
        onPress={pagar}
        cargando={pagando}
        deshabilitado={!montoValido || !metodo}
      />
      <Text style={{ color: c.textoSuave, fontSize: 12, textAlign: 'center' }}>
        Pago simulado: no se cobra dinero real.
      </Text>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  seccion: { fontSize: 16, fontWeight: '700' },
  paquetes: { flexDirection: 'row', gap: 10 },
  paquete: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 12, borderWidth: 1.5 },
  paqueteNum: { fontSize: 28, fontWeight: '800' },
  metodo: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1.5 },
  tipo: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 8, borderWidth: 1.5 },
});
