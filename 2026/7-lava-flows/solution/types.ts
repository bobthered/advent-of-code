export type Between = [string, string] | null;

export type From = {
  key: string;
  x: number;
  y: number;
} | null;

export type Location = {
  between: Between;
  from: From;
  x: number | null;
  y: number | null;
};

export type Locations = Map<string, Location[]>;
