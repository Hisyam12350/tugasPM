import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"
import {Text, TextInput, StyleSheet, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index(){
    const [nama, setNama] = useState("")
    const [kelas, setKelas] = useState("")
    const [jurusan, setJurusan] = useState("")

    const simpan = async () => {
        await AsyncStorage.setItem("nama", nama);
        await AsyncStorage.setItem("kelas", kelas);
        await AsyncStorage.setItem("jurusan", jurusan);

        setNama("");
        setKelas("");
        setJurusan("");
    };

    const ambil = async () => {
        const value = await AsyncStorage.multiGet(["nama", "kelas", "jurusan"]);
        if (value) {
            setNama(value[0][1] || "");
            setKelas(value[1][1] || "");
            setJurusan(value[2][1] || "");
        }
    };

    const hapus = async () => {
        await AsyncStorage.multiRemove(["nama", "kelas", "jurusan"]);
        setNama("");   
        setKelas("");   
        setJurusan("");
    };

    useEffect(() => {
        ambil();
    },[]);

    return(
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Penyimpanan Nama</Text>
                
                <View style={styles.displayBox}>
                    <Text style={styles.label}>Nama:</Text>
                    <Text style={styles.namaText}>{nama || "Belum ada nama"}</Text>
                    <Text style={styles.label}>Kelas:</Text>
                    <Text style={styles.namaText}>{kelas || "Belum ada kelas"}</Text>
                    <Text style={styles.label}>Jurusan:</Text>
                    <Text style={styles.namaText}>{jurusan || "Belum ada jurusan"}</Text>
                </View>

                <TextInput 
                    style={styles.input}
                    placeholder="Masukkan Nama" 
                    value={nama}
                    onChangeText={setNama}
                    placeholderTextColor="#999"
                />
                <TextInput 
                    style={styles.input}
                    placeholder="Masukkan Kelas" 
                    value={kelas}
                    onChangeText={setKelas}
                    placeholderTextColor="#999"
                />
                <TextInput 
                    style={styles.input}
                    placeholder="Masukkan Jurusan" 
                    value={jurusan}
                    onChangeText={setJurusan}
                    placeholderTextColor="#999"
                />

                <TouchableOpacity style={styles.buttonPrimary} onPress={simpan}>
                    <Text style={styles.buttonText}>Simpan</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonSecondary} onPress={ambil}>
                    <Text style={styles.buttonTextSecondary}>Ambil</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonDanger} onPress={hapus}>
                    <Text style={styles.buttonText}>Hapus</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 30,
    },
    displayBox: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    namaText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#007AFF',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        marginBottom: 20,
    },
    buttonPrimary: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonSecondary: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#007AFF',
    },
    buttonDanger: {
        backgroundColor: '#FF3B30',
        padding: 16,
        borderRadius: 10,
        shadowColor: '#FF3B30',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    buttonTextSecondary: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
});