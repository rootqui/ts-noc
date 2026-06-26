import { CheckService } from "../domain/use-cases/checks/check-service";
import { SendEmailLogs } from "../domain/use-cases/email/send-email-logs";
import { FileSystemDatasource } from "../infrastructure/datasources/file-system.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository";
import { CronService } from "./cron/cron-service";
import { EmailService } from './email/email.service';

const fileSystemLogRepository = new LogRepositoryImpl(new FileSystemDatasource()); 
const emailService = new EmailService();

export class Server {
    public static start(){
        console.log('Server started...');

        // new SendEmailLogs(
        //     emailService,
        //     fileSystemLogRepository
        // ).execute('');

        // emailService.sendEmailWithFileSystemLogs('');

        // CronService.createJob(
        //     '*/2 * * * * *', 
        //     () => {
        //         const url: string = 'http://localhost:3000/posts';
        //         new CheckService(
        //             fileSystemLogRepository,
        //             ()=>console.log('Sucess:', `${url} is OK`),
        //             (error) =>console.log(error)
        //         ).execute('http://localhost:3000/posts');
        //     }
        // );

    }
}

