export class AnalyzeArray {
  constructor(array) {
    this.array = array ?? null;
  }

  average(array) {
    const sum = array.reduce((prev, current) => prev + current, 0);
    return sum / array.length;
  }

  min(array) {
    return Math.min(...array);
  }

  max(array) {
    return Math.max(...array);
  }

  length(array) {
    return array.length;
  }

  object(array) {
    return {
      average: this.min,
      min: this.min,
      max: this.max,
      length: this.length,
    };
  }
}
