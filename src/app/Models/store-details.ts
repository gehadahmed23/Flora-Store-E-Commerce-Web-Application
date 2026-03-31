export class StoreDetails {
  private static id: number = 0;
  constructor(
    public name: string,
    public branches: string[],
    public logo: string
  ) {
    StoreDetails.id++;
  }
}
