export interface Flag {
  flag: string;
  description: string;
  example?: string;
}

export interface Command {
  id: string;
  name: string;
  description: string;
  category: string;
  example?: string;
  syntax?: string;
  aliases?: string[];
  flags?: Flag[];
  usage?: string;
  tips?: string[];
}

export type Category = {
  id: string;
  name: string;
  icon: string;
  count: number;
};