export interface Skill {
  name: string;
  description: string;
  execute(input: unknown): Promise<unknown>;
}

export abstract class BaseSkill implements Skill {
  abstract name: string;
  abstract description: string;
  abstract execute(input: unknown): Promise<unknown>;
}
