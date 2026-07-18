export interface Command {
  id: string;
  name: string;
  description: string;
  category: string;
  example?: string;
  syntax?: string;
  aliases?: string[];
}

export type Category = {
  id: string;
  name: string;
  icon: string;
  count: number;
};