import { z } from "zod";

export const planSchema = z.object({
  task: z.string().min(3, "Vazifa kamida 3 ta belgi bo'lishi kerak"),
});

export type PlanForm = z.infer<typeof planSchema>;

export interface DayTask {
  id: number;
  day: number;
  task: string;
  isCompleted: boolean;
}