import { CheckService } from "../domain/use-cases/checks/check-service.js";
import { CronService } from "./cron/cron-service.js";

export class Server {
    public static start(){
        console.log('Server started...');

        CronService.createJob(
            '*/2 * * * * *', 
            () => {
                const url: string = 'http://localhost:3000/posts';
                new CheckService(
                    ()=>console.log('Sucess:', `${url} is OK`),
                    (error) =>console.log(error)
                ).execute('http://localhost:3000/posts');
            }
        );

    }
}

