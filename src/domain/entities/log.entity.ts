export enum LogSeverityLevel {
    low = 'low',
    medium = 'medium',
    high = 'high',
} 

export class LogEntity {
    public level: LogSeverityLevel;
    public message: String;
    public createdAt: Date;

    constructor(message:string, level: LogSeverityLevel) {
        this.message = message;
        this.level = level;
        this.createdAt = new Date();
    }

    static fromJson = (json: string) : LogEntity => {
        const {message, level, createdAt} = JSON.parse(json);
        // if (!message) throw new Error("Message is required");
        // if (!message) throw new Error("Message is required");
        const log = new LogEntity(message, level);
        log.createdAt = createdAt;
        return log;
    }
}