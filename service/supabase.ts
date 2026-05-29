import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wjwdyuvvasspuxsjvleo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indqd2R5dXZ2YXNzcHV4c2p2bGVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwMzAzMzUsImV4cCI6MjA5NTYwNjMzNX0.0SBT8uFeiJx_p4g_k1p7ICe-SIR2o1FV_vOkdT5yYoo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});