export class AnalyzeArray {
  constructor(array) {
    array = this.array;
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
}
