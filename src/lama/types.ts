export type Recipe = {
  id: number | string;
  name: string;
  description: string;
  image: string;
  tag: string;
  minutes: number;
  ingredients: string[];
  instructions: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
