"use client";

import * as React from "react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { UploadTimetableCard } from "./UploadTimetableCard";
import { AIThinkingLoader } from "./AIThinkingLoader";
import { TimetablePreviewCard } from "./TimetablePreviewCard";
import { SubjectChapterSelector } from "./SubjectChapterSelector";
import { ExamDatePicker } from "./ExamDatePicker";
import { ExamTimePicker } from "./ExamTimePicker";
import { FeatureAvailabilityWrapper } from "@/src/components/dashboard/FeatureAvailabilityWrapper";
import { GraduationCap, Clock, Sparkles, Calendar, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import timetableService from "@/src/services/timetable.service";


const MOCK_SUBJECTS = ["Mathematics", "Science", "English", "Social Studies", "Hindi", "Gujarati"];

const MOCK_CHAPTERS: Record<string, string[]> = {
  Mathematics: ["Algebra", "Vectors", "Trigonometry", "Calculus", "Probability", "Geometry"],
  Science: ["Chemical Reactions", "Acid & Bases", "Metals", "Life Processes", "Control & Coordination", "Light Reflection"],
  English: ["Prose", "Poetry", "Grammar", "Composition", "Letter Writing"],
  "Social Studies": ["History", "Geography", "Civics", "Economics"],
  Hindi: ["Grammar", "Literature", "Essays"],
  Gujarati: ["Grammar", "Literature", "Poetry"],
};

interface ExamRow {
  id: string;
  subject: string;
  date: string;
  time: string;
  selectedChapters: string[];
}

export function TimetableForm({ onGenerateComplete }: { onGenerateComplete: () => void }) {
  const [timetableName, setTimetableName] = React.useState("");
  const [hasSchool, setHasSchool] = React.useState("Yes");
  const [isGenerating, setIsGenerating] = React.useState(false);
  
  // Dynamic Exam Rows (Start with 3)
  const [examRows, setExamRows] = React.useState<ExamRow[]>([
    { id: "1", subject: "", date: "", time: "", selectedChapters: [] },
    { id: "2", subject: "", date: "", time: "", selectedChapters: [] },
    { id: "3", subject: "", date: "", time: "", selectedChapters: [] },
  ]);

  const [formData, setFormData] = React.useState({
    standard: "Class 10",
    board: "GSEB",
    studyHours: "4",
    schoolStartTime: "08:00",
    schoolEndTime: "14:00",
  });

  // Duplicate Subject Prevention Logic
  const getAvailableSubjects = (currentRowId: string) => {
    const selectedInOtherRows = examRows
      .filter((row) => row.id !== currentRowId && row.subject)
      .map((row) => row.subject);
    return MOCK_SUBJECTS.filter((sub) => !selectedInOtherRows.includes(sub));
  };

  // Handle adding new row when last row is edited
  const handleRowChange = (id: string, field: keyof ExamRow, value: any) => {
    const updatedRows = examRows.map((row) =>
      row.id === id ? { ...row, [field]: value } : row
    );

    setExamRows(updatedRows);

    // If the last row is being edited and has a subject, add a new empty row
    const lastRow = updatedRows[updatedRows.length - 1];
    if (lastRow.id === id && field === "subject" && value) {
      setExamRows([...updatedRows, { id: Math.random().toString(), subject: "", date: "", time: "", selectedChapters: [] }]);
    }
  };

  const handleUploadClick = () => {
    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-zinc-900 border border-zinc-800 shadow-lg rounded-xl pointer-events-auto flex ring-1 ring-black ring-opacity-5 backdrop-blur-sm`}>
        <div className="flex-1 w-0 p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 pt-0.5">
              <Sparkles className="h-10 w-10 text-indigo-500" />
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-white">Version 2 Coming Soon!</p>
              <p className="mt-1 text-sm text-zinc-500">Upload timetable feature will be available in Version 2.</p>
            </div>
          </div>
        </div>
        <div className="flex border-l border-zinc-800">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="w-full border border-transparent rounded-none rounded-r-xl p-4 flex items-center justify-center text-sm font-medium text-indigo-400 hover:text-indigo-300 focus:outline-none"
          >
            Close
          </button>
        </div>
      </div>
    ), { duration: 3000 });
  };

  const handleGenerate = async () => {
    // 0. Validation for Timetable Name
    if (!timetableName || !timetableName.trim()) {
      toast.error("Please enter a timetable name.");
      return;
    }

    // 1. Client-Side validations (Empty check & active rows filter)
    const activeRows = examRows.filter(
      (r) => r.subject || r.date || r.time || (r.selectedChapters && r.selectedChapters.length > 0)
    );

    if (activeRows.length === 0) {
      toast.error("Please enter at least one subject with exam details.");
      return;
    }

    // Duplicate Subject Prevention Logic
    const subjects = activeRows.map((r) => r.subject.trim()).filter(Boolean);
    const uniqueSubjects = new Set(subjects);
    if (uniqueSubjects.size !== subjects.length) {
      toast.error("Duplicate subjects are not allowed. Please remove repeating subjects.");
      return;
    }

    // Business Rules Validation
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 30);

    for (let i = 0; i < activeRows.length; i++) {
      const row = activeRows[i];
      const label = row.subject ? `Subject "${row.subject}"` : `Row ${i + 1}`;

      if (!row.subject) {
        toast.error(`Subject name is required for row ${i + 1}.`);
        return;
      }
      if (!row.date) {
        toast.error(`Exam date is required for ${label}.`);
        return;
      }
      
      const examDate = new Date(row.date);
      examDate.setHours(0, 0, 0, 0);
      if (examDate.getTime() < today.getTime()) {
        toast.error(`Exam date for ${label} cannot be in the past.`);
        return;
      }
      if (examDate.getTime() > maxDate.getTime()) {
        toast.error(`Exam date for ${label} must be within 30 days from today.`);
        return;
      }

      if (!row.time) {
        toast.error(`Exam paper time is required for ${label}.`);
        return;
      }

      if (!row.selectedChapters || row.selectedChapters.length === 0) {
        toast.error(`Please select at least 1 chapter for ${label}.`);
        return;
      }
    }

    // Daily study hours validation
    const hours = Number(formData.studyHours);
    if (!formData.studyHours || isNaN(hours) || hours <= 0 || hours > 16) {
      toast.error("Daily study hours is required and must be between 1 and 16.");
      return;
    }

    // School timings validation
    if (hasSchool === "Yes") {
      if (!formData.schoolStartTime || !formData.schoolEndTime) {
        toast.error("School start time and end time are required when school is active.");
        return;
      }
      const [startH, startM] = formData.schoolStartTime.split(":").map(Number);
      const [endH, endM] = formData.schoolEndTime.split(":").map(Number);
      if (endH * 60 + endM <= startH * 60 + startM) {
        toast.error("School end time must be after school start time.");
        return;
      }
    }

    // 2. Disable button & Activate ChatGPT/Gemini style loading loader
    setIsGenerating(true);

    try {
      const payload = {
        timetableName: timetableName.trim(),
        subjects: activeRows.map((r) => ({
          subject: r.subject,
          date: r.date,
          time: r.time,
          selectedChapters: r.selectedChapters,
        })),
        studyHours: hours,
        hasSchool,
        schoolStartTime: hasSchool === "Yes" ? formData.schoolStartTime : undefined,
        schoolEndTime: hasSchool === "Yes" ? formData.schoolEndTime : undefined,
      };

      // Call reusable API service
      await timetableService.generate(payload);

      // Transition smoothly after animation completes
      setTimeout(() => {
        setIsGenerating(false);
        toast.success("Smart timetable generated successfully!");
        onGenerateComplete();
      }, 3500);

    } catch (error: any) {
      setIsGenerating(false);
      const backendError = error.response?.data?.message || "Failed to generate timetable. Please try again.";
      toast.error(backendError.replace(/ \| /g, '\n• '));
    }
  };

  if (isGenerating) {
    return (
      <Card className="p-8" glow>
        <AIThinkingLoader onComplete={() => { }} />
      </Card>
    );
  }



  return (
    <div className="space-y-6">
      <Card className="p-8 space-y-8" glow>
        {/* Timetable Configuration (Required, Top Section) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="text-indigo-400 animate-pulse" size={20} />
            <h3 className="text-lg font-bold">Timetable Configuration</h3>
          </div>
          <div>
            <Input
              label="Timetable Name"
              placeholder="e.g. Board Exam Prep, Physics Boost, Final Revision Schedule"
              value={timetableName}
              onChange={(e) => setTimetableName(e.target.value)}
              className="bg-zinc-900 border-zinc-800 focus:border-indigo-500 text-white rounded-xl placeholder:text-zinc-650"
            />
          </div>
        </div>

        {/* Academic Profile */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap className="text-indigo-400" size={20} />
            <h3 className="text-lg font-bold">Academic Profile</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Standard"
              value={formData.standard}
              readOnly
              className="bg-zinc-900/50 cursor-not-allowed"
            />
            <Input
              label="Board"
              value={formData.board}
              readOnly
              className="bg-zinc-900/50 cursor-not-allowed"
            />
          </div>
        </div>

        {/* Dynamic Exam Dates & Chapters */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Calendar className="text-indigo-400" size={20} />
            <h3 className="text-lg font-bold">Exam Schedule</h3>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-12 gap-3 text-xs text-zinc-500 font-medium px-2">
              <div className="col-span-4">SUBJECT</div>
              <div className="col-span-4">EXAM DATE</div>
              <div className="col-span-4">PAPER TIME</div>
            </div>

            <AnimatePresence>
              {examRows.map((row) => (
                <motion.div
                  key={row.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3 p-4 rounded-xl bg-zinc-900/20 border border-zinc-800/50"
                >
                  <div className="grid grid-cols-12 gap-3 items-center">
                    {/* Subject Dropdown */}
                    <div className="col-span-4">
                      <select
                        value={row.subject}
                        onChange={(e) => handleRowChange(row.id, "subject", e.target.value)}
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                      >
                        <option value="" disabled className="bg-zinc-900">Select Subject</option>
                        {getAvailableSubjects(row.id).map((sub) => (
                          <option key={sub} value={sub} className="bg-zinc-900">{sub}</option>
                        ))}
                      </select>
                    </div>

                    {/* Custom Date Picker UI */}
                    <div className="col-span-4">
                      <ExamDatePicker
                        value={row.date}
                        onChange={(val) => handleRowChange(row.id, "date", val)}
                      />
                    </div>

                    {/* Custom Time Picker UI */}
                    <div className="col-span-4">
                      <ExamTimePicker
                        value={row.time}
                        onChange={(val) => handleRowChange(row.id, "time", val)}
                      />
                    </div>
                  </div>

                  {/* Expandable Chapter Section */}
                  <AnimatePresence>
                    {row.subject && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 border-t border-zinc-800/50 mt-2">
                          <label className="text-xs font-medium text-zinc-500 block mb-2">SELECT CHAPTERS</label>
                          <SubjectChapterSelector
                            chapters={MOCK_CHAPTERS[row.subject] || []}
                            selectedChapters={row.selectedChapters}
                            onChange={(selected) => handleRowChange(row.id, "selectedChapters", selected)}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Time Availability */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Clock className="text-indigo-400" size={20} />
            <h3 className="text-lg font-bold">Time Availability</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Daily Study Hours"
              type="number"
              value={formData.studyHours}
              onChange={(e) => setFormData({ ...formData, studyHours: e.target.value })}
            />

            {/* Conditional Logic Toggle */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 block">Do you have school during exams?</label>
              <div className="flex gap-2">
                {["Yes", "No"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setHasSchool(option)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${hasSchool === option
                        ? "bg-indigo-600 text-white"
                        : "bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:border-zinc-700"
                      }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* School Timings (Conditional) */}
          <AnimatePresence>
            {hasSchool === "Yes" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300 block">School Start Time</label>
                    <input
                      type="time"
                      value={formData.schoolStartTime}
                      onChange={(e) => setFormData({ ...formData, schoolStartTime: e.target.value })}
                      className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300 block">School End Time</label>
                    <input
                      type="time"
                      value={formData.schoolEndTime}
                      onChange={(e) => setFormData({ ...formData, schoolEndTime: e.target.value })}
                      className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Upload Section */}
        <FeatureAvailabilityWrapper isLocked={true} featureName="Upload Timetable">
          <UploadTimetableCard />
        </FeatureAvailabilityWrapper>

        {/* Action Button */}
        <div className="flex justify-end mt-6">
          <button
            onClick={handleGenerate}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-indigo-500/20"
          >
            <Sparkles size={16} /> AI Generate Timetable
          </button>
        </div>
      </Card>
    </div>
  );
}
