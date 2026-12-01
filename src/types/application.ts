export type Status = "Applied" | "Interview" | "Offer" | "Rejected";

export type Application = {
  id: string;
  company: string;
  position: string;
  status: Status;
  appliedDate: string;
  notes?: string;
};
