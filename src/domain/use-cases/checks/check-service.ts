import { LogEntity, LogSeverityLevel, LogEntityOptions } from '../../entities/log.entity';
import { LogRepository } from '../../repository/log.repository';

interface CheckServiceUseCase {
    execute(url: string): Promise<boolean>; 
}

type SucessCallback = (() => void) | undefined;
type ErrorCallback = ((error: string) => void) | undefined;

export class CheckService implements CheckServiceUseCase{

    constructor(
        private readonly logRepository :LogRepository,
        private readonly sucessCallback: SucessCallback,
        private readonly errorCallback: ErrorCallback,
    ){}

    public async execute(url: string): Promise<boolean> {
        try {
            const req = await fetch(url);
            
            if (!req.ok) {
                throw new Error(`Error on check service ${ url }`);
            }

            const option: LogEntityOptions = {
                message:`Service ${url} working`,
                level: LogSeverityLevel.low,
                origin: 'check-service.ts'
            }
            const log = new LogEntity(option);
            this.logRepository.saveLogs(log);
            this.sucessCallback && this.sucessCallback();
            return true;
        } catch (error) {
            const errorMessage = `${url} is not OK. ${error}`
            const option: LogEntityOptions = {
                message: errorMessage,
                level: LogSeverityLevel.high,
                origin: 'check-service.ts'
            }
            const log =  new LogEntity(option);
            this.logRepository.saveLogs(log);
            this.errorCallback && this.errorCallback(`${errorMessage}`);
            return false;   
        }

    }
}