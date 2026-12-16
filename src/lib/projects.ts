/**
 * "Việc đã làm" on the homepage. The block stays hidden while this list is empty.
 * Add a project only after the Board has approved it and the customer agreed to be named
 * (or the description is anonymous). Never invent projects.
 */
export type Project = {
  title: string;
  /** Customer name, or an anonymous description such as "Một trường THCS tại Thái Nguyên". */
  client: string;
  year: string;
  services: string[];
  summary: string;
  approved: boolean;
};

export const projects: Project[] = [];

export const approvedProjects = projects.filter((p) => p.approved);
