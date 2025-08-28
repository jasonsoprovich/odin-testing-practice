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
      average: this.average(array),
      min: this.min(array),
      max: this.max(array),
      length: this.length(array),
    };
  }
}
