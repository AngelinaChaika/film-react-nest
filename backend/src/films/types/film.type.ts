import { Schedule } from './schedule.type';

export type Film = {
  id: string;
  rating: number;
  director: string;
  tags: string[];
  title: string;
  about: string;
  description: string;
  image: string;
  cover: string;
  schedule: Schedule[];
};
