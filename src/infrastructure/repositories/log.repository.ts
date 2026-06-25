import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogRepository } from "../../domain/repository/log.repository";
import { LogDatasource } from '../../domain/datasources/log.datasource';

export class LogRepositoryImpl implements LogRepository {

    constructor(
        private readonly logDataSource: LogDatasource
    ){}

    async saveLogs(log: LogEntity): Promise<void> {
        this.logDataSource.saveLogs(log);
    }
    async getLogs(serverityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        return this.logDataSource.getLogs(serverityLevel);
    }

}