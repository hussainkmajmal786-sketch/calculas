import { seedDefaultData } from '../firebase/services';

export const bootstrapDummyData = async () => {
  await seedDefaultData();
  // Extend this helper to insert demo tasks/users via Firebase Emulator for local testing.
};
