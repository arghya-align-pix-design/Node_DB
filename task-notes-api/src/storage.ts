import { promises as fs } from "node:fs";
import path from "node:path";

export class FileStorage {
  constructor(private dataPath: string) {}

  private async ensureFile(): Promise<void> {
    try {
        console.log("Checking file:", this.dataPath);
      await fs.access(this.dataPath);
      console.log("File exists");
    } catch {
        console.log("File missing, creating…");
      await fs.mkdir(path.dirname(this.dataPath), { recursive: true });
      await fs.writeFile(this.dataPath, JSON.stringify([]));
        console.log("File created")
    }
  }

  async loadNotes<T = any[]>(): Promise<T> {
    await this.ensureFile();
    const raw = await fs.readFile(this.dataPath, "utf-8");
    return JSON.parse(raw);
  }

  async saveNotes(notes: any[]): Promise<void> {
    await this.ensureFile();
    await fs.writeFile(
      this.dataPath,
      JSON.stringify(notes, null, 2),
      "utf-8"
    );
  }

  async watchChanges(callback: () => void): Promise<void> {
    await this.ensureFile();
    fs.watch(this.dataPath);
  }
}
