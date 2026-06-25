import fs from "fs";
import { LogDatasource } from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

export class FileSystemDatasource implements LogDatasource {

    private readonly logPath = 'logs/';
    private readonly allLogsPath = 'logs/logs-all.log';
    private readonly lowLogsPath = 'logs/logs-low.log';
    private readonly mediumLogsPath = 'logs/logs-medium.log';
    private readonly highLogsPath = 'logs/logs-high.log';
    
    constructor(){
        this.createLogsFiles();
    }

    private createLogsFiles  = () => {
        if (!fs.existsSync(this.logPath)){
            // fs.mkdirSync(this.logPath, {recursive: true});
            fs.mkdirSync(this.logPath);
        }

        [
            this.allLogsPath,
            this.lowLogsPath,
            this.mediumLogsPath,
            this.highLogsPath,
        ].forEach(path => {
            if (fs.existsSync(path)) return;
            fs.writeFileSync(path, '');
        })

    }

    async saveLogs(newLog: LogEntity): Promise<void> {

        const logAsJson = `${JSON.stringify(newLog)}\n`;

        fs.appendFileSync(this.allLogsPath, logAsJson);
        
        if (newLog.level === LogSeverityLevel.low) {
            fs.appendFileSync(this.lowLogsPath, logAsJson);
            return;
        }
        
        if (newLog.level === LogSeverityLevel.medium) {
            fs.appendFileSync(this.mediumLogsPath, logAsJson);
            return;
        }
        
        if (newLog.level === LogSeverityLevel.high) {
            fs.appendFileSync(this.highLogsPath, logAsJson);
            return;
        }

        return;
    }

    private getLogsFromFile = (path: string): LogEntity[] => {
        const content = fs.readFileSync(path, 'utf-8');
        const logs = content.split('\n').map(
            log => LogEntity.fromJson(log)
        );

        return logs;
    }

    async getLogs(serverityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        switch (serverityLevel) {
            case LogSeverityLevel.low:
                return this.getLogsFromFile(this.lowLogsPath);
         
            case LogSeverityLevel.medium:
                return this.getLogsFromFile(this.mediumLogsPath);
         
            case LogSeverityLevel.high:
                return this.getLogsFromFile(this.highLogsPath);
         
            default:
                throw new Error(`${serverityLevel} not implemented`);
        }
    }

}