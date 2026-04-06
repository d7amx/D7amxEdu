import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "https://blckilkadfzqrmkhfnld.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsY2tpbGthZGZ6cXJta2hmbmxkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU1MTEzODYsImV4cCI6MjA5MTA4NzM4Nn0.ebe2MygibbRtWUCZUGTWO5Fr45bA1yYEPitZaxlUcjg";

export const supabase = createClient(supabaseUrl, supabaseKey);
