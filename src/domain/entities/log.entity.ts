export enum LogSeverityLevel {
    low = 'low',
    medium = 'medium',
    high = 'high',
} 

export interface LogEntityOptions{
    level: LogSeverityLevel;
    message: String;
    createdAt?: Date;
    origin: String;

}

export class LogEntity {
    public level: LogSeverityLevel;
    public message: String;
    public createdAt?: Date;
    public origin: String;

    constructor(options: LogEntityOptions) {
        const {message, level, origin, createdAt = new Date()} = options;
        this.message = message;
        this.level = level;
        this.createdAt = createdAt;
        this.origin = origin;
    }

    static fromJson = (json: string) : LogEntity => {
        const {message, level, createdAt, origin} = JSON.parse(json);
        const log = new LogEntity({
            message,
            level,
            createdAt,
            origin
        });

        return log;
    }
}