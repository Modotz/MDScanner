import Ionicons from '@expo/vector-icons/Ionicons';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';

export default function QRScannerScreen() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();
    const [scannedItems, setScannedItems] = useState([]);
    const [scanned, setScanned] = useState(false);
    const [highlightedCode, setHighlightedCode] = useState(null);

    useEffect(() => {
        (async () => {
            setScannedItems([]);
        })();
    }, []);


    if (Platform.OS === 'android') {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }


    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="grant permission" />
            </View>
        );
    }

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    const handleDelete = (code) => {
        Alert.alert('Hapus Item', `Yakin ingin hapus ${code}?`, [
            { text: 'Batal' },
            {
                text: 'Hapus',
                onPress: () => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    setScannedItems(prev => prev.filter(item => item.code !== code));
                    // Optional: hapus dari SQLite juga
                },
            },
        ]);

    };

    return (
        <View style={styles.container}>
            {/* <CameraView style={styles.camera} facing={facing} /> */}
            <CameraView
                style={styles.camera}
                facing={facing}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr", "ean13"],
                }}
                onBarcodeScanned={
                    ({ data }) => {
                        //console.log(data); // here you can get your barcode id or url

                        // Jika data sudah di sacan tidak di ijinkan
                        // if (!scannedCodes.includes(data)) {
                        //     setScannedCodes(prev => [...prev, data]);
                        // }
                        // setScanned(true);
                        // setTimeout(() => setScanned(false), 2000); // debounce

                        // Data yang sama di perbolehkan masuk lagi
                        // if (!scanned) {
                        //     setScannedItems(prev => [...prev, data]);
                        //     setScanned(true); // lock scanning

                        //     // unlock setelah 2 detik
                        //     setTimeout(() => {
                        //         setScanned(false);
                        //     }, 2000);
                        // }

                        // update Qty Item
                        if (!scanned) {
                            setScanned(true);

                            setScannedItems(prevItems => {
                                const index = prevItems.findIndex(item => item.code === data);
                                let updated;

                                if (index !== -1) {
                                    updated = [...prevItems];
                                    updated[index].qty += 1;
                                } else {
                                    updated = [...prevItems, { code: data, qty: 1 }];
                                }

                                setHighlightedCode(data); // tandai yang berubah

                                // Reset highlight setelah 2 detik
                                setTimeout(() => setHighlightedCode(null), 2000);

                                return updated;
                            });

                            setTimeout(() => setScanned(false), 1500);
                        }

                    }
                }
            />
            <FlatList
                data={scannedItems}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text>1</Text>
                        <Text
                            style={[
                                styles.item,
                                item.code === highlightedCode ? styles.highlighted : styles.normal,
                            ]}
                        >
                            {item.code}
                        </Text>
                        <Text>{item.qty}</Text>
                        <Text style={styles.delete} onPress={() => handleDelete(item.code)}>
                            <Ionicons name={'trash-outline'} color={'#cc3e3eff'} size={24} />
                        </Text>
                    </View>
                )}

                style={styles.list}
            />



            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
                    <Ionicons name={'camera-reverse-outline'} color={'#fff'} size={42} />
                </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
                <Button title="Reset List" onPress={() => setScannedItems([])} />
                <Button title="Undo" onPress={() => {
                    setScannedItems(prev => {
                        if (prev.length === 0) return [];
                        const last = prev[prev.length - 1];
                        if (last.qty > 1) {
                            const updated = [...prev];
                            updated[updated.length - 1].qty -= 1;
                            return updated;
                        } else {
                            return prev.slice(0, -1);
                        }
                    });
                }} />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        position: 'absolute',
        top: 50,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        paddingHorizontal: 64,
    },
    textResult: {
        position: 'absolute',
        top: 64,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        paddingHorizontal: 64,
    },
    button: {
        flex: 1,
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
    list: { flex: 1, backgroundColor: '#fff' },
    item: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ccc',
    },
    highlighted: {
        backgroundColor: '#d1f7c4', // hijau muda
    },
    normal: {
        backgroundColor: '#fff',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    delete: {
        fontSize: 18,
        color: 'red',
        padding: 10,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
    }

});
