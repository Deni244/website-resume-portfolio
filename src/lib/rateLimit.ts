
type IPData = {
  recent: number[];     // масив timestamp-ів для хвилинного ліміту
  dailyCount: number;   // кількість запитів за день
  dayReset: number;     // час останнього скидання денного ліміту
};

const ipStore = new Map<string, IPData>();
const WINDOW_MS = 60 * 1000; 
const MAX_REQUESTS = 3;
const MAX_DAILY = 5; 


export function checkRateLimit(ip: string): { allowed: boolean; message?: string } {
    const now = Date.now();

    //Перевірка чи є користувач з таким IP, якщо нема реєструємо
    if (!ipStore.has(ip)) {
      ipStore.set(ip, { recent: [], dailyCount: 0, dayReset: now });
    }

    const ipData = ipStore.get(ip)!;
    // Скидання денного ліміту щодня
    if (now - ipData.dayReset > 24 * 60 * 60_000) {
      ipData.dailyCount = 0;
      ipData.dayReset = now;
    }
    // Перевірка денного ліміту
    if (ipData.dailyCount >= MAX_DAILY) {
      return {allowed: false, message: 'Досягнуто денний ліміт листів' };
    }

    // Перевірка ліміту по хвилині
    ipData.recent = ipData.recent.filter(ts => now - ts < WINDOW_MS); //очистка записів що старші за 1хв
    if (ipData.recent.length >= MAX_REQUESTS) {
      return {allowed: false, message: 'Забагато запитів за хвилину, спробуйте пізніше' }
    }

    // Додаємо новий timestamp
    ipData.recent.push(now);
    ipData.dailyCount++;
    ipStore.set(ip, ipData);

     return { allowed: true };

}