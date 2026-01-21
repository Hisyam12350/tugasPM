import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Text, TextInput, StyleSheet, View, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Todo {id: string, task: string, completed: boolean}

export default function TodoList() {
    const [tugas, setTugas] = useState<Todo[]>([]);
    const [masukanTugas, setMasukanTugas] = useState("");

    // Load todos
    const loadTugas = async () => {
        const savedTodos = await AsyncStorage.getItem("todos");
        if (savedTodos) {
            setTugas(JSON.parse(savedTodos));
        }
    };

    // Save todos
    const saveTugas = async (todoList: Todo[]) => {
        await AsyncStorage.setItem("todos", JSON.stringify(todoList));
    };

    // Add todo
    const tambahTugas = async () => {
        if (masukanTugas.trim() === "") return;

        const tugasBaru: Todo = {
            id: Date.now().toString(),
            task: masukanTugas.trim(),
            completed: false,
        };

        const updateTugas = [...tugas, tugasBaru];
        setTugas(updateTugas);
        await saveTugas(updateTugas);
        setMasukanTugas("");
    };

    // Toggle todo
    const toggleTugas = async (id: string) => {
        const updatedTugas = tugas.map(asem =>
            asem.id === id ? { ...asem, completed: !asem.completed } : asem
        );
        setTugas(updatedTugas);
        await saveTugas(updatedTugas);
    };

    // Delete todo
    const deleteTugas = async (id: string) => {
        const updatedTodos = tugas.filter(todo => todo.id !== id);
        setTugas(updatedTodos);
        await saveTugas(updatedTodos);
    };

    useEffect(() => {
        loadTugas();
    }, []);

    const renderTodo = ({ item }: { item: Todo }) => (
        <View style={styles.todoItem}>
            <TouchableOpacity onPress={() => toggleTugas(item.id)}>
                <Text style={[styles.todoText, item.completed && styles.completed]}>
                    {item.completed ? "✓" : "○"} {item.task}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTugas(item.id)}>
                <Text style={styles.deleteText}>❌</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Todo List</Text>
            
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Tambah tugas..."
                    value={masukanTugas}
                    onChangeText={setMasukanTugas}
                />
                <TouchableOpacity style={styles.addButton} onPress={tambahTugas}>
                    <Text style={styles.addButtonText}>Tambah</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={tugas}
                renderItem={renderTodo}
                keyExtractor={(item) => item.id}
                style={styles.list}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    addButton: {
        backgroundColor: '#007AFF',
        padding: 10,
        borderRadius: 5,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    list: {
        flex: 1,
    },
    todoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    todoText: {
        fontSize: 16,
    },
    completed: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    deleteText: {
        fontSize: 16,
    },
});