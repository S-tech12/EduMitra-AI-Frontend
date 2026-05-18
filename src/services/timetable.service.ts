import api from '../lib/axios';

export interface SubjectScheduleInput {
  subject: string;
  date: string;
  time: string;
  selectedChapters: string[];
}

export interface GenerateTimetableDto {
  timetableName: string;
  subjects: SubjectScheduleInput[];
  studyHours: number | string;
  hasSchool: string; // 'Yes' | 'No'
  schoolStartTime?: string;
  schoolEndTime?: string;
}

export interface TimetableTask {
  subject: string;
  chapter: string;
  time: string;
  type: 'Learning' | 'Revision' | 'Exam';
  completed: boolean;
}

export interface TimetableDay {
  date: string;
  day: string;
  tasks: TimetableTask[];
}

export interface SchoolTiming {
  hasSchool: string;
  schoolStartTime?: string;
  schoolEndTime?: string;
}

export interface TimetableResponse {
  _id: string;
  userId: string;
  timetableName: string;
  expiresAt: string;
  nearestExamDate?: string;
  subjects: SubjectScheduleInput[];
  dailyStudyHours: number;
  schoolTiming: SchoolTiming;
  generatedTimetable: TimetableDay[];
  tips: string[];
  suggestions: string[];
  motivationalQuote?: string;
  generatedAt: string;
}

class TimetableService {
  /**
   * Triggers the AI timetable generation backend pipeline.
   */
  async generate(data: GenerateTimetableDto): Promise<TimetableResponse> {
    const response = await api.post('/timetable/generate', data);
    return response.data.data.timetable;
  }

  /**
   * Fetches all active (unexpired) generated smart timetables for the student.
   */
  async getAll(): Promise<TimetableResponse[]> {
    const response = await api.get('/timetable');
    return response.data.data.timetables;
  }

  /**
   * Fetches an individual smart study timetable by its MongoDB ID.
   */
  async getById(id: string): Promise<TimetableResponse> {
    const response = await api.get(`/timetable/${id}`);
    return response.data.data.timetable;
  }

  /**
   * Fetches the latest generated smart timetable for the current logged-in user.
   */
  async getLatest(): Promise<TimetableResponse | null> {
    const response = await api.get('/timetable/latest');
    return response.data.data.timetable;
  }

  /**
   * Toggles the completion status of a specific task within a specific timetable.
   */
  async toggleTaskById(id: string, date: string, subject: string, chapter: string): Promise<TimetableResponse> {
    const response = await api.patch(`/timetable/${id}/task/toggle`, { date, subject, chapter });
    return response.data.data.timetable;
  }

  /**
   * Toggles the completion status of a specific study card session on the latest active timetable.
   */
  async toggleTask(date: string, subject: string, chapter: string): Promise<TimetableResponse> {
    const response = await api.patch('/timetable/task/toggle', { date, subject, chapter });
    return response.data.data.timetable;
  }
}

const timetableService = new TimetableService();
export default timetableService;
