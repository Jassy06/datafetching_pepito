import { Stack } from "expo-router";
import { DataProvider } from "../context/DataContext";

export default function RootLayout() {
  return (
    <DataProvider>
      <Stack>
        <Stack.Screen name="index" options={{
            headerTitle: "Data Fetching"
        }}/>
      </Stack>
    </DataProvider>
  );
}
