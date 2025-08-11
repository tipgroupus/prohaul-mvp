import React, { useState, useEffect } from 'react';
import { View, Text, Button, TextInput, ScrollView, StyleSheet } from 'react-native';
import { create } from 'zustand';
import { supabase } from './supabase';
import MapboxGL from '@react-native-mapbox-gl/maps';
import Stripe from '@stripe/stripe-react-native';
import * as Location from 'expo-location';
import { averageRates } from '../../packages/shared/rates';

MapboxGL.setAccessToken('YOUR_MAPBOX_TOKEN');

const useHaulStore = create((set) => ({
  jobs: [],
  city: 'nashville',
  fetchJobs: async () => {
    const { data } = await supabase.from('jobs').select('*');
    set({ jobs: data });
  },
  addJob: async (job) => {
    await supabase.from('jobs').insert([job]);
  },
  updateRates: async (city, rates) => {
    await supabase.from('rates').upsert({ city, ...rates });
  },
}));

const useUserStore = create((set) => ({
  user: null,
  userType: 'client',
  signIn: async (email, password) => {
    const { data } = await supabase.auth.signInWithPassword({ email, password });
    set({ user: data.user });
  },
}));

export default function App() {
  const { userType } = useUserStore();
  const { fetchJobs } = useHaulStore();

  useEffect(() => {
    fetchJobs();
    (async () => {
      await Location.requestForegroundPermissionsAsync();
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ProHAUL MVP</Text>
      <Button title="Sign In as Client/Driver/Admin" onPress={() => { /* Implement */ }} />
      {userType === 'client' && <ClientFlow />}
      {userType === 'driver' && <DriverFlow />}
      {userType === 'admin' && <AdminPane />}
    </View>
  );
}

const ClientFlow = () => {
  const { addJob, city } = useHaulStore();
  const [rateType, setRateType] = useState('hourly');
  const avgRate = averageRates[city]?.[rateType] || 'N/A';

  return (
    <ScrollView style={styles.form}>
      <MapboxGL.MapView style={{ height: 200 }}>
        <MapboxGL.Camera zoomLevel={12} centerCoordinate={[-86.7816, 36.1627]} />
      </MapboxGL.MapView>
    </ScrollView>
  );
};

const DriverFlow = () => {
  const { jobs } = useHaulStore();
  const [location, setLocation] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [payType, setPayType] = useState('weekly');

  useEffect(() => {
    (async () => {
      const loc = await Location.getCurrentPositionAsync();
      setLocation(loc);
    })();
  }, []);

  const calculatePayout = (rate, payType) => {
    let payout = rate * 0.8;
    if (payType === 'instant') payout *= 0.99;
    return payout;
  };

  const requestPayout = async (amount, payType) => {
    const { error } = await Stripe.confirmPayment({ /* Stripe params */ });
    if (payType === 'weekly') {
      // Batch via Stripe transfers
    }
  };

  return (
    <ScrollView>
      {selectedJob && (
        <View>
          <MapboxGL.MapView style={{ height: 200 }}>
            <MapboxGL.UserLocation visible={true} />
          </MapboxGL.MapView>
          <Button title="Request Payout" onPress={() => requestPayout(calculatePayout(selectedJob.rate, payType), payType)} />
        </View>
      )}
    </ScrollView>
  );
};

const AdminPane = () => {
  return null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  form: {
    marginTop: 20,
  },
});
