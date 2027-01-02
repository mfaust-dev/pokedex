export class Cache {
    private cache: Map<string, CacheEntry<unknown>>;
    private readonly interval: number;
    private reapIntervalId: NodeJS.Timeout | undefined;

    constructor(interval: number) {
        this.cache = new Map<string, CacheEntry<unknown>>()
        this.interval = interval;
        this.reapIntervalId = setInterval(() => { this.reap() }, this.interval);
    }

    add<T>(key: string, val: T): void {
        const entry = {
            createdAt: Date.now(),
            val: val
        }
        this.cache.set(key, entry);
    }

    get<T>(key: string): T | undefined {
        const entry = this.cache.get(key) as CacheEntry<T> | undefined;
        return entry?.val;
    }

    private reap(): void {
        const currentTime = Date.now();
        this.cache.forEach((value: CacheEntry<unknown>, key: string) => {
            if (currentTime - value.createdAt > this.interval) {
                this.cache.delete(key);
            }
        });
    }

    stopReapLoop(): void {
        clearInterval(this.reapIntervalId);
        this.reapIntervalId = undefined;
    }
}

export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};