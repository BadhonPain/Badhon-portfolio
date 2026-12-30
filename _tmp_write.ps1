$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$content = @"
export type ProjectCategory = \"software\" | \"academic\" | \"learning\" | \"problem-solving\";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  /** Optional path to a real screenshot in /public (e.g. \"/projects/ecosync.png\"). */
  image?: string;
  imageAlt?: string;
  /** Academic term label (e.g. \"1-1\"). */
  academicTerm?: string;
  /** Associated course label/code. */
  courseLabel?: string;
};

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  software: \"Software\",
  academic: \"Academic\",
  learning: \"Learning & Coursework\",
  \"problem-solving\": \"Problem Solving\",
};
"@
[System.IO.File]::WriteAllText('E:\badhon-portfolio\src\data\projects.ts', $content, $utf8NoBom)