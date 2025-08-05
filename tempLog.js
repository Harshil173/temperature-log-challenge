class TemperatureLog {
  constructor() {
    this.readings = [];
    this.prefixSum = [0]; 
  }

  // 1. Adds new reading
  addReading(temp) {
    this.readings.push(temp);
    this.prefixSum.push(this.prefixSum[this.prefixSum.length - 1] + temp);
  }

  // 2. Average of last k readings
  getAverage(k) {
    let n = this.readings.length;
    if (k > n) return null; 
    let sumLastK = this.prefixSum[n] - this.prefixSum[n - k];
    return sumLastK / k;
  }

  // 3. Max average over any window of size k (Used Sliding Window)
  getMaxWindow(k) {
    let n = this.readings.length;
    if (k > n) return null;

    let windowSum = 0;
    for (let i = 0; i < k; i++) {
      windowSum += this.readings[i];
    }
    let maxSum = windowSum;

    for (let i = k; i < n; i++) {
      windowSum += this.readings[i] - this.readings[i - k];
      maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum / k;
  }
}

let log = new TemperatureLog();
log.addReading(5);
log.addReading(-2);
log.addReading(3);
log.addReading(7);
log.addReading(6);

console.log(log.getAverage(2)); 
console.log(log.getMaxWindow(3)); 
