// EjerciciosFundamentos
// CCC218 - Programacion Movil
// Angel Rodas - 41811211

import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

// a) Funciones y variables
function saludar(nombre) {
  return `Hola, ${nombre}! Bienvenido a la app.`;
}

const nombreUsuario = 'Angel';

// b) Condicional (ternario)
const edad = 26;
const mensajeEdad = edad >= 18 ? 'Mayor de edad' : 'Menor de edad';

// c) Bucle con .map()
const tareas = [
  { id: 1, titulo: 'Estudiar React Native', completada: true },
  { id: 2, titulo: 'Hacer guia de ejercicios', completada: true },
  { id: 3, titulo: 'Subir proyecto a GitHub', completada: false },
  { id: 4, titulo: 'Grabar video demostrativo', completada: false },
  { id: 5, titulo: 'Entregar tarea en Canvas', completada: false },
];

export default function App() {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicios Fundamentos</Text>
      <Text style={styles.subtitulo}>
        Funciones, variables y flujos de control en React Native
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>a) Funciones y variables</Text>
        <Text style={styles.label}>Nombre del usuario:</Text>
        <Text style={styles.valor}>{nombreUsuario}</Text>
        <Text style={styles.label}>Saludo generado:</Text>
        <Text style={styles.valor}>{saludar(nombreUsuario)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>b) Condicional</Text>
        <Text style={styles.label}>Edad:</Text>
        <Text style={styles.valor}>{edad} anios</Text>
        <Text style={styles.label}>Resultado (ternario):</Text>
        <Text style={[styles.valor, edad >= 18 ? styles.mayor : styles.menor]}>
          {mensajeEdad}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>c) Bucle con .map()</Text>
        <Text style={styles.label}>Lista de tareas:</Text>
        <View style={styles.lista}>
          {tareas.map((tarea) => (
            <Text key={tarea.id} style={styles.item}>
              {tarea.completada ? '[x]' : '[ ]'} {tarea.titulo}
            </Text>
          ))}
        </View>
      </View>

      <Text style={styles.footer}>Angel Rodas - 41811211</Text>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f8fafc',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#38bdf8',
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#38bdf8',
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 6,
  },
  valor: {
    fontSize: 16,
    color: '#f8fafc',
    fontWeight: '500',
  },
  mayor: {
    color: '#4ade80',
  },
  menor: {
    color: '#f87171',
  },
  lista: {
    marginTop: 6,
  },
  item: {
    fontSize: 15,
    color: '#e2e8f0',
    paddingVertical: 4,
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: '#64748b',
    marginTop: 10,
  },
});
