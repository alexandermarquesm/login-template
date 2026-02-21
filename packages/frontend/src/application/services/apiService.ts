import { WelcomeData } from "../../domain/models/WelcomeData";

export const fetchWelcomeData = async (
  apiUrl: string,
): Promise<WelcomeData> => {
  const response = await fetch(`${apiUrl}/`);
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  return response.json();
};
