import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, TextInput, View, Text, Button } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Task } from './types/Todo';
import Row from './components/Row';
import { useTodos } from './hooks/useTodos';

export default function App() {
  const { tasks, input, setInput, addTask, toggleTask, removeTask } = useTodos();

  return (

    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Todo list</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={{ flex: 1 }}
            value={input}
            placeholder='Enter task'
            onChangeText={setInput}
            onSubmitEditing={addTask}
          />
          <Button title="Save" onPress={addTask} />
        </View>
        <FlatList<Task>
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Row
              item={item}
              deleteTodo={removeTask}
              toggleTodo={toggleTask}
            />
          )}
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },
  title: { fontSize: 24, textAlign: 'center', marginVertical: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
});