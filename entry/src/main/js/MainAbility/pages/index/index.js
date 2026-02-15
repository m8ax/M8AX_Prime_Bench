import app from '@system.app';
import brightness from '@system.brightness';

export default {
    data: {
        message: "Select A Test",
        result: "",
        gemelos: "",
        capicuas: "",
        distribucion: "",
        historyTitle: "Last Primes Found:",
        lastPrimes: "",
        isRunning: false,
        customLimit: 2000000,
        currentYear: ""
    },
    onInit() {
        const year = new Date().getFullYear();
        this.currentYear = year > 3999 ? year.toString() : year + " - " + this.toRoman(year);
        try {
            if (this.$page) {
                this.$page.onCrownRotate = this.handleCrownRotation;
            }
        } catch (e) {
        }
    },
    handleCrownRotation(e) {
        const list = this.$element('mainList');
        if (list) {
            list.scrollBy({ dx: 0, dy: e.rotate > 0 ? 120 : -120, smooth: true });
        }
    },
    toRoman(num) {
        const lookup = {
            M: 1000,
            CM: 900,
            D: 500,
            CD: 400,
            C: 100,
            XC: 90,
            L: 50,
            XL: 40,
            X: 10,
            IX: 9,
            V: 5,
            IV: 4,
            I: 1
        };
        let roman = '';
        for (let i in lookup) {
            while (num >= lookup[i]) {
                roman += i;
                num -= lookup[i];
            }
        }
        return roman;
    },
    swipeHandler(e) {
        if (e.direction === 'right') {
            this.isRunning = false;
            brightness.setKeepScreenOn({ keepScreenOn: false });
            app.terminate();
        }
    },
    prepareBench(limit) {
        if (this.isRunning) {
            return;
        }
        this.customLimit = limit;
        this.startBenchmark();
    },
    startBenchmark() {
        this.isRunning = true;
        this.message = "Running Analysis...";
        this.result = this.gemelos = this.capicuas = this.distribucion = this.lastPrimes = "";
        brightness.setKeepScreenOn({ keepScreenOn: true });
        setTimeout(() => {
            this.calculatePrimes();
        }, 50);
    },
    isPalinMath(n) {
        if (n < 10) {
            return true;
        }
        if (n % 10 === 0) {
            return false;
        }
        let rev = 0, original = n;
        while (n > 0) {
            rev = (rev * 10) + (n % 10);
            n = (n / 10) | 0;
        }
        return rev === original;
    },
    calculatePrimes() {
        const max = this.customLimit;
        let count = 0, twins = 0, palins = 0, lastP = -1, ends = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], primesArray = [],
            i = 2;
        const chunkSize = 25000;
        const startTime = Date.now();
        let lastEtaTime = startTime, lastEtaI = i, secLeft = 0;
        const step = () => {
            if (!this.isRunning) {
                app.terminate();
                return;
            }
            const end = Math.min(i + chunkSize, max + 1);
            for (; i < end; i++) {
                let isP = false;
                if (i < 11) {
                    if (i === 2 || i === 3 || i === 5 || i === 7) {
                        isP = true;
                    }
                } else if (i % 2 !== 0 && i % 3 !== 0 && i % 5 !== 0 && i % 7 !== 0) {
                    isP = true;
                    const sqrtI = Math.sqrt(i);
                    let d = 11;
                    while (d <= sqrtI) {
                        if (i % d === 0 || i % (d + 2) === 0 || i % (d + 6) === 0 || i % (d + 8) === 0 ||
                            i % (d + 12) === 0 || i % (d + 18) === 0 || i % (d + 20) === 0 || i % (d + 26) === 0) {
                            isP = false;
                            break;
                        }
                        d += 30;
                    }
                }
                if (isP) {
                    count++;
                    if (lastP !== -1 && i - lastP === 2) {
                        twins++;
                    }
                    if (this.isPalinMath(i)) {
                        palins++;
                    }
                    ends[i % 10]++;
                    lastP = i;
                    if (primesArray.length >= 90) {
                        primesArray.shift();
                    }
                    primesArray.push(i);
                }
            }
            if (i <= max) {
                const now = Date.now();
                if (now - lastEtaTime > 2000) {
                    secLeft = Math.ceil((max - i) / ((i - lastEtaI) / (now - lastEtaTime)) / 1000);
                    lastEtaTime = now;
                    lastEtaI = i;
                }
                this.message =
                    "Progress: " + Math.floor((i / max) * 100) + "%" + (secLeft > 0 ? "\nETA: " + secLeft + "s" : "");
                setTimeout(step, 2);
            } else {
                this.finalize(count, (Date.now() - startTime) / 1000, twins, palins, ends, primesArray);
            }
        };
        step();
    },
    finalize(count, elapsed, twins, palins, ends, primesArray) {
        this.result = count + " Primes In " + elapsed.toFixed(2) + "s\n(" + Math.round(count / elapsed) + " P/s)";
        this.gemelos = twins;
        this.capicuas = palins;
        let d = "";
        [1, 2, 3, 5, 7, 9].forEach(e => {
            if (ends[e] > 0) {
                d += "In [" + e + "]: " + ((ends[e] / count) * 100).toFixed(4) + "%\n";
            }
        });
        this.distribucion = d;
        this.historyTitle = "Last Primes Found:";
        let lines = [];
        for (let j = 0; j < primesArray.length; j += 3) {
            lines.push(primesArray.slice(j, j + 3).join(", "));
        }
        this.lastPrimes = lines.join("\n");
        this.message = "Analysis Finished!";
        this.isRunning = false;
        brightness.setKeepScreenOn({ keepScreenOn: false });
    }
}