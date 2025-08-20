export interface AIProvider {
  process(text: string): Promise<any>;
}
