import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../api/apiClient';

const TicketResultScreen = ({ route, navigation }) => {
  const { bookingId } = route.params;
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      // Assuming endpoint GET /api/bookings/:id exists
      // If not, we might need to use a different one or create it
      const response = await apiClient.get(`/bookings/${bookingId}`);
      if (response.data.success) {
        setBooking(response.data.booking);
      } else {
        setError('No se encontró la reserva');
      }
    } catch (err) {
      console.error(err);
      setError('Error al obtener detalles del boleto');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action) => {
    // Here we would call an endpoint to mark ticket as used/checked-in
    // For now, just simulate
    if (action === 'accept') {
      Alert.alert('Éxito', 'Boleto validado correctamente', [
        { text: 'OK', onPress: () => navigation.navigate('Home') }
      ]);
    } else {
      navigation.goBack();
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4338ca" />
        <Text>Verificando boleto...</Text>
      </View>
    );
  }

  if (error || !booking) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error || 'Boleto inválido'}</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Atrás</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verificar Boleto</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.ticketCard}>
          <Image 
            source={{ uri: booking.movie?.posterUrl || 'https://via.placeholder.com/150' }} 
            style={styles.poster}
          />
          
          <View style={styles.details}>
            <Text style={styles.movieTitle}>{booking.movie?.title}</Text>
            <Text style={styles.genre}>{booking.movie?.genre}</Text>
            
            <View style={styles.infoRow}>
              <Text style={styles.label}>Cine:</Text>
              <Text style={styles.value}>CineVers Plaza Norte</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Fecha:</Text>
              <Text style={styles.value}>
                {booking.schedule?.date ? new Date(booking.schedule.date).toLocaleDateString() : 'N/A'}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Horario:</Text>
              <Text style={styles.value}>{booking.schedule?.time}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Sala:</Text>
              <Text style={styles.value}>{booking.schedule?.room}</Text>
            </View>
          </View>
        </View>

        <View style={styles.seatsContainer}>
          <Text style={styles.sectionTitle}>Asientos Seleccionados</Text>
          <View style={styles.seatsGrid}>
            {booking.seats?.map((seat, index) => (
              <View key={index} style={styles.seatBadge}>
                <Text style={styles.seatText}>
                  {seat.row}{seat.column || seat.number}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.denyButton]}
            onPress={() => handleAction('deny')}
          >
            <Text style={styles.actionText}>Denegar</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.acceptButton]}
            onPress={() => handleAction('accept')}
          >
            <LinearGradient
              colors={['#d946ef', '#8b5cf6']}
              style={styles.gradientButton}
            >
              <Text style={styles.actionText}>Aceptar</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#4338ca',
  },
  backText: {
    color: '#fff',
    fontSize: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  ticketCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    elevation: 3,
    marginBottom: 20,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 10,
  },
  details: {
    flex: 1,
    marginLeft: 15,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#1f2937',
  },
  genre: {
    color: '#6b7280',
    fontSize: 12,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
    width: 60,
    fontSize: 12,
    color: '#4b5563',
  },
  value: {
    flex: 1,
    fontSize: 12,
    color: '#1f2937',
  },
  seatsContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1f2937',
  },
  seatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  seatBadge: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  seatText: {
    color: '#4338ca',
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  actionButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  denyButton: {
    backgroundColor: '#1f2937',
  },
  acceptButton: {
    overflow: 'hidden',
  },
  gradientButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4338ca',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
});

export default TicketResultScreen;
