import { CheckService } from "../domain/use-cases/checks/check-service";
import { FileSystemDatasource } from "../infrastructure/datasources/file-system.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository";
import { CronService } from "./cron/cron-service";

const fileSystemLogRepository = new LogRepositoryImpl(new FileSystemDatasource()); 

export class Server {
    public static start(){
        console.log('Server started...');

        CronService.createJob(
            '*/2 * * * * *', 
            () => {
                const url: string = 'http://localhost:3000/posts';
                new CheckService(
                    fileSystemLogRepository,
                    ()=>console.log('Sucess:', `${url} is OK`),
                    (error) =>console.log(error)
                ).execute('http://localhost:3000/posts');
            }
        );

    }
}

