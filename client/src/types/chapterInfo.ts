// Tipos para informações detalhadas de capítulos bíblicos

export interface SummarySection {
  subtitle: string;
  content: string;
}

export interface AdditionalSection {
  subtitle: string;
  content?: string;
  items?: string[];
}

export interface Summary {
  title: string;
  sections: SummarySection[];
  additionalSections?: AdditionalSection[];
}

export interface Connection {
  reference: string;
  connection: string;
  description: string;
}

export interface Connections {
  title: string;
  items: Connection[];
}

export interface TeachingPoint {
  title: string;
  reference: string;
  description: string;
}

export interface TeachingPoints {
  title: string;
  items: TeachingPoint[];
}

export interface Application {
  title: string;
  description: string;
}

export interface Applications {
  title: string;
  items: Application[];
}

export interface Person {
  name: string;
  description: string;
  reference: string;
}

export interface People {
  title: string;
  items: Person[];
}

export interface Place {
  name: string;
  description: string;
  reference: string;
}

export interface Places {
  title: string;
  items: Place[];
}

export interface Event {
  day?: string;
  event: string;
  description: string;
  reference: string;
}

export interface Events {
  title: string;
  items: Event[];
}

export interface Lesson {
  lesson: string;
  description: string;
}

export interface Lessons {
  title: string;
  items: Lesson[];
}

export interface Topics {
  title: string;
  items: string[];
}

export interface Theme {
  theme: string;
  description: string;
}

export interface Themes {
  title: string;
  items: Theme[];
}

export interface PrayerPoint {
  title: string;
  description: string;
}

export interface PrayerPoints {
  title: string;
  items: PrayerPoint[];
}

export interface ToughQuestion {
  question: string;
  answer: string;
}

export interface ToughQuestions {
  title: string;
  items: ToughQuestion[];
}

export interface DiscussionQuestions {
  title: string;
  items: string[];
}

export interface ChapterInfo {
  summary: Summary;
  connections: Connections;
  teachingPoints: TeachingPoints;
  applications: Applications;
  people: People;
  places: Places;
  events: Events;
  lessons: Lessons;
  topics: Topics;
  themes: Themes;
  prayerPoints: PrayerPoints;
  toughQuestions: ToughQuestions;
  discussionQuestions: DiscussionQuestions;
}

export interface BookChapters {
  [chapter: string]: ChapterInfo;
}

export interface ChaptersInfo {
  [book: string]: BookChapters;
}
