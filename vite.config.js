import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The repository is published as a project site at /MeetingRooms/.
export default defineConfig({
  base: '/MeetingRooms/',
  plugins: [react()],
});
